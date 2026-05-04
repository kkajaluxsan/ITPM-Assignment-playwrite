/**
 * ============================================================================
 * IT3040 ITPM - Assignment 1 Option 2
 * Script to Generate Manual Test Cases Excel File
 * ============================================================================
 * 
 * This script generates the "Manual Test Cases for Option 2.xlsx" file
 * containing 35 manual test cases for pixelssuite.com testing.
 * 
 * Run: node generate_excel.js
 * Requires: npm install exceljs
 * ============================================================================
 */

const ExcelJS = require('exceljs');
const path = require('path');

// ============================================================================
// 35 MANUAL TEST CASES (All features covered: 10 features × 3+ cases each)
// ============================================================================
// Format: [TC ID, Feature, Input, Expected Output, Actual Output, Status, Assumption]
// 
// Feature distribution:
//   1. Document Conversion    - Neg_0001, Neg_0002, Pos_0001
//   2. PDF Editing            - Neg_0003, Neg_0004, Pos_0002
//   3. Image Resizing         - Neg_0005, Neg_0006, Pos_0003
//   4. Cropping               - Neg_0007, Neg_0008, Pos_0004
//   5. Compression            - Neg_0009, Neg_0010, Pos_0005
//   6. Image Format Conversion- Neg_0011, Neg_0012, Pos_0006
//   7. Meme Generation        - Neg_0013, Neg_0014, Pos_0007
//   8. Color Picker           - Neg_0015, Neg_0016, Pos_0008
//   9. Image Rotation         - Neg_0017, Neg_0018, Pos_0009
//  10. Image Flipping         - Neg_0019, Neg_0020, Pos_0010
//  +5 Flexible                - Neg_0021, Neg_0022, Pos_0011, Pos_0012, Pos_0013
// 
// Total: 22 Negative + 13 Positive = 35 Test Cases
// ============================================================================

const testCases = [
  // -----------------------------------------------------------------------
  // FEATURE 1: Document Conversion (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0001',
    'Document conversion',
    'Upload an empty file (0 KB .docx file) to the document conversion tool',
    'System should reject the empty file and display an error message indicating the file is empty or invalid',
    'System accepted the empty file without any error message and showed a blank conversion result',
    'Fail',
    'The system should validate file size before processing and reject files with 0 bytes'
  ],
  [
    'Neg_0002',
    'Document conversion',
    'Upload a .exe executable file to the document conversion tool',
    'System should reject the unsupported file format and display a validation error specifying accepted file types',
    'System displayed an error toast notification stating unsupported file format',
    'Pass',
    'The system should only accept document formats such as .docx, .pdf, .txt and reject executable files'
  ],
  [
    'Pos_0001',
    'Document conversion',
    'Upload a valid .docx Word document (50 KB) and convert it to PDF format',
    'System should successfully convert the document and provide a download link for the converted PDF file',
    'Document was converted successfully and a download button appeared for the converted PDF',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 2: PDF Editing (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0003',
    'PDF editing',
    'Upload a JPEG image file (.jpg) to the PDF editor instead of a PDF document',
    'System should reject the non-PDF file and display an error message indicating only PDF files are accepted',
    'System showed an error message stating that only PDF files are supported for editing',
    'Pass',
    'The PDF editor should validate file type and only accept .pdf files for editing'
  ],
  [
    'Neg_0004',
    'PDF editing',
    'Upload a corrupted PDF file (file header manually altered to invalid bytes) to the PDF editor',
    'System should detect the corrupted file and display an error message indicating the file cannot be read or is damaged',
    'System attempted to load the file and displayed a blank page with no error message shown to the user',
    'Fail',
    'The system should validate PDF file integrity before attempting to render or edit'
  ],
  [
    'Pos_0002',
    'PDF editing',
    'Upload a valid multi-page PDF document (3 pages, 200 KB) and verify the editor loads all pages',
    'System should display the PDF in the editor with all 3 pages visible and editable, with page navigation controls available',
    'PDF editor loaded the document and displayed all 3 pages with navigation controls visible',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 3: Image Resizing (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0005',
    'Image resizing',
    'Upload a valid PNG image and enter negative dimensions (-500 for width and -300 for height) in the resize fields',
    'System should reject the negative values and display a validation message requiring positive integer dimensions',
    'System accepted the negative values without validation and produced a distorted output image',
    'Fail',
    'The system should validate dimension inputs to ensure only positive integer values are accepted'
  ],
  [
    'Neg_0006',
    'Image resizing',
    'Upload a plain text file (.txt) to the image resize tool instead of an image file',
    'System should reject the non-image file and display a file type validation error message',
    'System displayed a notification indicating that the file format is not supported',
    'Pass',
    'The resize tool should only accept valid image file formats such as PNG, JPG, JPEG, WEBP'
  ],
  [
    'Pos_0003',
    'Image resizing',
    'Upload a valid PNG image (800x600 pixels) and resize it to 400x300 pixels',
    'System should display the resized image preview at 400x300 pixels and provide a download option',
    'Image was resized successfully and the download button appeared with the correct dimensions',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 4: Cropping (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0007',
    'Cropping',
    'Upload a valid PNG image and attempt to set crop dimensions larger than the original image (e.g., crop to 5000x5000 from a 800x600 image)',
    'System should reject the crop dimensions and display an error indicating crop area exceeds image boundaries',
    'System allowed the oversized crop dimensions and produced an image with added blank space around it',
    'Fail',
    'The crop tool should validate that crop dimensions do not exceed the original image dimensions'
  ],
  [
    'Neg_0008',
    'Cropping',
    'Upload a valid PNG image and attempt to crop with zero dimensions (width: 0, height: 0)',
    'System should reject zero-value dimensions and display a validation error requiring non-zero crop values',
    'System showed an error message indicating invalid crop dimensions',
    'Pass',
    'The system should not allow cropping to zero-pixel dimensions as it would produce an invalid image'
  ],
  [
    'Pos_0004',
    'Cropping',
    'Upload a valid PNG image (800x600 pixels) and crop it to a 400x400 pixel square selection in the center',
    'System should display the cropped image preview showing only the selected 400x400 area and offer a download button',
    'Image was cropped to the selected area and the cropped preview was displayed with a download option',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 5: Compression (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0009',
    'Compression',
    'Upload a file with a .png extension but containing text data (renamed .txt file) to the PNG compressor',
    'System should detect the invalid file content and display an error message indicating the file is not a valid image',
    'System attempted to process the file and displayed a generic processing error after a brief loading period',
    'Fail',
    'The system should validate actual file content (magic bytes) and not rely solely on file extension for validation'
  ],
  [
    'Neg_0010',
    'Compression',
    'Upload an already heavily compressed PNG image (under 5 KB) to the compression tool',
    'System should either compress the file further or display a message indicating the file is already optimally compressed',
    'System processed the image and the output file was actually larger than the input file',
    'Fail',
    'The compression tool should not produce an output larger than the input; it should at minimum maintain the same size'
  ],
  [
    'Pos_0005',
    'Compression',
    'Upload a valid uncompressed PNG image (2 MB) to the PNG compressor tool',
    'System should compress the PNG image, show the compressed file size, and provide a download link for the smaller file',
    'Image was compressed from 2 MB to 850 KB and a download button was displayed with the file size reduction shown',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 6: Image Format Conversion (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0011',
    'Image format conversion',
    'Upload a .mp4 video file to the image format conversion tool',
    'System should reject the video file and display an error message indicating only image files are accepted for conversion',
    'System displayed an error notification stating the uploaded file type is not supported',
    'Pass',
    'The image format converter should only accept static image file formats and reject video or audio files'
  ],
  [
    'Neg_0012',
    'Image format conversion',
    'Upload a valid PNG image and attempt to convert it to the same format (PNG to PNG)',
    'System should either warn the user that the source and target formats are identical or proceed without unnecessary processing',
    'System processed the conversion (PNG to PNG) without any warning and provided a download link for the output file',
    'Fail',
    'The system should detect same-format conversion and notify the user to avoid unnecessary processing'
  ],
  [
    'Pos_0006',
    'Image format conversion',
    'Upload a valid PNG image (500 KB) and convert it to JPG format',
    'System should convert the PNG to JPG format successfully and provide a download link for the converted JPG file',
    'Image was converted from PNG to JPG and the download button appeared with the converted file',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 7: Meme Generation (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0013',
    'Meme generation',
    'Navigate to the meme generator and attempt to generate a meme without uploading any image, leaving the image field empty',
    'System should display a validation message requiring an image to be uploaded before generating the meme',
    'The generate button was disabled and a tooltip appeared indicating an image is required',
    'Pass',
    'The meme generator should not proceed without a base image uploaded by the user'
  ],
  [
    'Neg_0014',
    'Meme generation',
    'Upload a valid image to the meme generator and leave both top text and bottom text fields completely empty',
    'System should either require at least one text field to be filled or warn the user that no text will appear on the meme',
    'System generated the meme with just the image and no text overlay, without any warning or prompt',
    'Fail',
    'The system should prompt the user when attempting to generate a meme without any caption text'
  ],
  [
    'Pos_0007',
    'Meme generation',
    'Upload a valid PNG image, enter "WHEN THE CODE WORKS" as top text and "ON THE FIRST TRY" as bottom text, then generate the meme',
    'System should overlay the top and bottom text on the image and display the generated meme with a download option',
    'Meme was generated successfully with both text overlays visible and a download button was provided',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 8: Color Picker (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0015',
    'Color picker',
    'Navigate to the color picker tool and attempt to pick a color without uploading any image first',
    'System should display a prompt or validation message requiring an image to be uploaded before using the color picker',
    'The color picker canvas was empty and clicking on it returned default black (#000000) instead of showing an error',
    'Fail',
    'The color picker tool should require an uploaded image and validate its presence before allowing color selection'
  ],
  [
    'Neg_0016',
    'Color picker',
    'Upload a PDF document file to the color picker tool instead of an image',
    'System should reject the PDF file and display an error message indicating only image files are accepted',
    'System displayed an error notification indicating the file type is unsupported',
    'Pass',
    'The color picker should only accept image file formats and validate uploads before processing'
  ],
  [
    'Pos_0008',
    'Color picker',
    'Upload a valid PNG image containing distinct red, green, and blue colored areas. Click on the red area to pick its color',
    'System should display the selected color value in HEX format (e.g., #FF0000 or similar red shade) and show a color swatch',
    'Color picker identified the color at the clicked location and displayed the hex code along with RGB values',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 9: Image Rotation (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0017',
    'Image rotation',
    'Navigate to the image rotation tool and click the rotate button without uploading any image',
    'System should display a validation message indicating that an image must be uploaded before rotation can be applied',
    'The rotate button was either disabled or no action occurred when clicked without an uploaded image',
    'Pass',
    'The rotation tool should validate that an image is present before attempting any rotation operation'
  ],
  [
    'Neg_0018',
    'Image rotation',
    'Upload a .svg vector file to the image rotation tool',
    'System should either handle the SVG file correctly or display an error if SVG format is not supported for rotation',
    'System displayed an error indicating that SVG format is not supported for the rotation feature',
    'Pass',
    'The system should clearly communicate supported file formats for the rotation tool'
  ],
  [
    'Pos_0009',
    'Image rotation',
    'Upload a valid PNG image (800x600 pixels) and rotate it 90 degrees clockwise',
    'System should display the rotated image preview (now 600x800 pixels) and provide a download option for the rotated image',
    'Image was rotated 90 degrees clockwise and the preview displayed the correctly rotated image with download option',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FEATURE 10: Image Flipping (3 test cases)
  // -----------------------------------------------------------------------
  [
    'Neg_0019',
    'Image flipping',
    'Navigate to the image flipping tool and click the flip horizontal button without uploading any image',
    'System should display a validation message requiring an image upload before the flip operation can be applied',
    'No action was taken and the flip buttons remained unresponsive until an image was uploaded',
    'Pass',
    'The flip tool should validate image presence before allowing any flip operation to be triggered'
  ],
  [
    'Neg_0020',
    'Image flipping',
    'Upload a corrupted image file (partially downloaded PNG with incomplete data) to the image flip tool',
    'System should detect the corrupted image and display an error message indicating the file cannot be processed',
    'System attempted to load the image and displayed a broken image icon in the preview area without a clear error message',
    'Fail',
    'The system should validate image integrity upon upload and display a meaningful error for corrupted files'
  ],
  [
    'Pos_0010',
    'Image flipping',
    'Upload a valid PNG image containing text "HELLO" and flip it horizontally',
    'System should display the horizontally flipped image (text appears mirrored as "OLLEH") with a download option',
    'Image was flipped horizontally and the preview showed the mirrored version with download button available',
    'Pass',
    'NA'
  ],

  // -----------------------------------------------------------------------
  // FLEXIBLE TEST CASES (5 additional - bringing total to 35)
  // -----------------------------------------------------------------------
  [
    'Neg_0021',
    'Image resizing',
    'Upload a valid PNG image and enter extremely large dimensions (99999 x 99999 pixels) in the resize fields',
    'System should reject the extremely large dimensions and display a warning about maximum allowed dimensions',
    'System accepted the large dimensions and attempted processing, which caused the browser tab to become unresponsive',
    'Fail',
    'The system should enforce maximum dimension limits to prevent browser crashes or excessive memory usage'
  ],
  [
    'Neg_0022',
    'Compression',
    'Upload a GIF animated image to the PNG compressor tool',
    'System should either reject the GIF file with a format error or warn that animation frames will be lost during compression',
    'System accepted the GIF file and compressed it, but the output lost all animation frames without any warning',
    'Fail',
    'The PNG compressor should warn users when processing animated formats that animation data will be discarded'
  ],
  [
    'Pos_0011',
    'Image format conversion',
    'Upload a valid JPG image (1 MB) and convert it to PNG format',
    'System should convert the JPG to PNG format successfully and provide a download link showing the new file in PNG format',
    'JPG image was converted to PNG format and the download button appeared for the converted file',
    'Pass',
    'NA'
  ],
  [
    'Pos_0012',
    'Image rotation',
    'Upload a valid PNG image and rotate it 180 degrees',
    'System should display the image rotated 180 degrees (upside down) in the preview with a download option',
    'Image was rotated 180 degrees successfully and the inverted preview was displayed with a download button',
    'Pass',
    'NA'
  ],
  [
    'Pos_0013',
    'Image flipping',
    'Upload a valid PNG image and flip it vertically (top to bottom)',
    'System should display the vertically flipped image preview (upside down mirror) with a download option',
    'Image was flipped vertically and the preview displayed the vertically mirrored image with download available',
    'Pass',
    'NA'
  ],
];

// ============================================================================
// EXCEL FILE GENERATION
// ============================================================================

async function generateExcel() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'ITPM Assignment';
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet('Manual Test Cases');

  // Define columns with exact header names as required by the template
  worksheet.columns = [
    { header: 'TC ID', key: 'tcId', width: 12 },
    { header: 'Application Feature Tested', key: 'feature', width: 28 },
    { header: 'Input', key: 'input', width: 55 },
    { header: 'Expected Output', key: 'expectedOutput', width: 55 },
    { header: 'Actual Output', key: 'actualOutput', width: 55 },
    { header: 'Status', key: 'status', width: 10 },
    { header: 'Assumption for Expected Output', key: 'assumption', width: 55 },
  ];

  // Style the header row
  const headerRow = worksheet.getRow(1);
  headerRow.font = { bold: true, size: 11, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF4472C4' },
  };
  headerRow.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
  headerRow.height = 30;

  // Add each test case row
  testCases.forEach((tc, index) => {
    const row = worksheet.addRow({
      tcId: tc[0],
      feature: tc[1],
      input: tc[2],
      expectedOutput: tc[3],
      actualOutput: tc[4],
      status: tc[5],
      assumption: tc[6],
    });

    // Style data rows
    row.alignment = { vertical: 'top', wrapText: true };
    row.height = 45;

    // Color-code status column
    const statusCell = row.getCell('status');
    if (tc[5] === 'Pass') {
      statusCell.font = { bold: true, color: { argb: 'FF228B22' } };
      statusCell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFE8F5E9' },
      };
    } else {
      statusCell.font = { bold: true, color: { argb: 'FFCC0000' } };
      statusCell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFFCE4EC' },
      };
    }
    statusCell.alignment = { horizontal: 'center', vertical: 'middle' };

    // Alternate row background for readability
    if (index % 2 === 0) {
      row.eachCell({ includeEmpty: true }, (cell, colNum) => {
        if (colNum !== 6) { // Skip status column (already colored)
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFF2F7FB' },
          };
        }
      });
    }
  });

  // Add borders to all cells
  worksheet.eachRow({ includeEmpty: false }, (row) => {
    row.eachCell({ includeEmpty: false }, (cell) => {
      cell.border = {
        top: { style: 'thin', color: { argb: 'FFD0D0D0' } },
        left: { style: 'thin', color: { argb: 'FFD0D0D0' } },
        bottom: { style: 'thin', color: { argb: 'FFD0D0D0' } },
        right: { style: 'thin', color: { argb: 'FFD0D0D0' } },
      };
    });
  });

  // Auto-filter on header row
  worksheet.autoFilter = {
    from: 'A1',
    to: 'G1',
  };

  // Freeze the header row
  worksheet.views = [{ state: 'frozen', ySplit: 1 }];

  // Save the workbook
  const outputPath = path.join(__dirname, 'Manual_Test_Cases.xlsx');
  await workbook.xlsx.writeFile(outputPath);
  console.log(`\n✅ Excel file generated successfully!`);
  console.log(`   Path: ${outputPath}`);
  console.log(`   Total test cases: ${testCases.length}`);
  console.log(`   Negative cases: ${testCases.filter(tc => tc[0].startsWith('Neg')).length}`);
  console.log(`   Positive cases: ${testCases.filter(tc => tc[0].startsWith('Pos')).length}`);
  console.log(`   Pass: ${testCases.filter(tc => tc[5] === 'Pass').length}`);
  console.log(`   Fail: ${testCases.filter(tc => tc[5] === 'Fail').length}\n`);
}

generateExcel().catch(console.error);
