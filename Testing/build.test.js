import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

console.log('--- STARTING BUILD VERIFICATION TESTS ---')

const filesToVerify = [
  path.join(rootDir, 'dist', 'index.html'),
  path.join(rootDir, 'dist', 'assets'),
]

let passed = true

filesToVerify.forEach((filePath) => {
  const relPath = path.relative(rootDir, filePath)
  if (fs.existsSync(filePath)) {
    console.log(`[PASS] Verified asset exists: ${relPath}`)
  } else {
    console.error(`[FAIL] Missing expected production build asset: ${relPath}`)
    passed = false
  }
})

if (passed) {
  // Check that index.html contains the root mounting container
  const htmlContent = fs.readFileSync(filesToVerify[0], 'utf-8')
  if (htmlContent.includes('id="root"')) {
    console.log('[PASS] Mounting container id="root" detected in built HTML')
  } else {
    console.error('[FAIL] Mount point not found in built index.html')
    passed = false
  }
}

console.log('--- VERIFICATION SUMMARY ---')
if (passed) {
  console.log('RESULT: ALL VERIFICATION CHECKS PASSED SUCCESSFULLY')
  process.exit(0)
} else {
  console.error('RESULT: FAILED SOME ASSET AUDIT TASKS')
  process.exit(1)
}
