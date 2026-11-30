#!/usr/bin/env node
/**
 * Open USC 10th / 9th Edition Backflow PSID Pass/Fail CLI Validator (MIT License)
 * Usage:
 *   node scripts/validate-rpz-psid.mjs --assembly rpz --edition 10 --cv1 6.8 --cv2 1.8 --rvop 2.6
 *   node scripts/validate-rpz-psid.mjs --assembly dcva --cv1 1.4 --cv2 0.7
 *   node scripts/validate-rpz-psid.mjs --assembly pvb --cv1 1.6 --air 1.2
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const thresholds = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'data', 'usc10-thresholds.json'), 'utf8')
);

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      out[k] = v;
    }
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
const assembly = (args.assembly || 'rpz').toLowerCase();
const edition = String(args.edition || '10');
const cv1 = args.cv1 !== undefined ? Number(args.cv1) : NaN;
const cv2 = args.cv2 !== undefined ? Number(args.cv2) : NaN;
const rvop = args.rvop !== undefined ? Number(args.rvop) : NaN;
const air = args.air !== undefined ? Number(args.air) : NaN;
const cv2Tight = args['cv2-tight'] !== 'false';

if (!['rpz', 'dcva', 'pvb'].includes(assembly)) {
  console.error('Error: --assembly must be one of rpz, dcva, pvb');
  process.exit(2);
}

const findings = [];
let pass = true;

if (assembly === 'rpz') {
  const spec = edition === '9' ? thresholds.standards.usc_9th.assemblies.rpz : thresholds.standards.usc_10th.assemblies.rpz;
  if (Number.isNaN(cv1) || Number.isNaN(rvop)) {
    console.error('Error: RPZ validation requires --cv1 and --rvop (numeric PSID values).');
    process.exit(2);
  }
  if (rvop < spec.rvop_min_psid) {
    pass = false;
    findings.push(`FAIL: Relief Valve Opening Point (${rvop.toFixed(1)} PSID) is below minimum ${spec.rvop_min_psid.toFixed(1)} PSID.`);
  } else {
    findings.push(`PASS: Relief Valve Opening Point (${rvop.toFixed(1)} PSID) >= ${spec.rvop_min_psid.toFixed(1)} PSID.`);
  }

  const minCv1 = edition === '9' ? Math.max(spec.check_1_min_psid, rvop + spec.check_1_min_buffer_above_rvop) : spec.check_1_min_psid;
  if (cv1 < minCv1 || cv1 <= rvop) {
    pass = false;
    findings.push(
      edition === '9'
        ? `FAIL: Check #1 (${cv1.toFixed(1)} PSID) must be >= 5.0 PSID and >= RVOP + 3.0 (${(rvop + 3).toFixed(1)} PSID) under USC 9th Ed.`
        : `FAIL: Check #1 (${cv1.toFixed(1)} PSID) must be >= 5.0 PSID and strictly greater than RVOP (${rvop.toFixed(1)} PSID) under USC 10th Ed.`
    );
  } else {
    findings.push(`PASS: Check #1 (${cv1.toFixed(1)} PSID) meets USC ${edition}th Ed. threshold (buffer above RVOP: +${(cv1 - rvop).toFixed(1)} PSID).`);
  }

  if (!cv2Tight || (!Number.isNaN(cv2) && cv2 < spec.check_2_min_psid)) {
    pass = false;
    findings.push(`FAIL: Check #2 failed tightness / minimum ${spec.check_2_min_psid.toFixed(1)} PSID threshold.`);
  } else {
    findings.push(`PASS: Check #2 closed tight${!Number.isNaN(cv2) ? ` (${cv2.toFixed(1)} PSID)` : ''}.`);
  }
} else if (assembly === 'dcva') {
  const spec = thresholds.standards.usc_10th.assemblies.dcva;
  if (Number.isNaN(cv1) || Number.isNaN(cv2)) {
    console.error('Error: DCVA validation requires --cv1 and --cv2 (numeric PSID values).');
    process.exit(2);
  }
  if (cv1 < spec.check_1_min_psid) {
    pass = false;
    findings.push(`FAIL: Check #1 (${cv1.toFixed(1)} PSID) < ${spec.check_1_min_psid.toFixed(1)} PSID.`);
  } else {
    findings.push(`PASS: Check #1 (${cv1.toFixed(1)} PSID) >= ${spec.check_1_min_psid.toFixed(1)} PSID.`);
  }
  if (cv2 < spec.check_2_min_psid) {
    pass = false;
    findings.push(`FAIL: Check #2 (${cv2.toFixed(1)} PSID) < ${spec.check_2_min_psid.toFixed(1)} PSID.`);
  } else {
    findings.push(`PASS: Check #2 (${cv2.toFixed(1)} PSID) >= ${spec.check_2_min_psid.toFixed(1)} PSID.`);
  }
} else if (assembly === 'pvb') {
  const spec = thresholds.standards.usc_10th.assemblies.pvb;
  if (Number.isNaN(cv1) || Number.isNaN(air)) {
    console.error('Error: PVB validation requires --cv1 and --air (numeric PSID values).');
    process.exit(2);
  }
  if (air < spec.air_inlet_min_psid) {
    pass = false;
    findings.push(`FAIL: Air Inlet opening (${air.toFixed(1)} PSID) < ${spec.air_inlet_min_psid.toFixed(1)} PSID.`);
  } else {
    findings.push(`PASS: Air Inlet opened at ${air.toFixed(1)} PSID >= ${spec.air_inlet_min_psid.toFixed(1)} PSID.`);
  }
  if (cv1 < spec.check_1_min_psid) {
    pass = false;
    findings.push(`FAIL: Check Valve (${cv1.toFixed(1)} PSID) < ${spec.check_1_min_psid.toFixed(1)} PSID.`);
  } else {
    findings.push(`PASS: Check Valve held ${cv1.toFixed(1)} PSID >= ${spec.check_1_min_psid.toFixed(1)} PSID.`);
  }
}

console.log(JSON.stringify({ assembly: assembly.toUpperCase(), edition: `USC ${edition}th Ed.`, result: pass ? 'PASS' : 'FAIL', findings }, null, 2));
process.exit(pass ? 0 : 1);
