// ============================================
// Pattern Templates & SVG Data
// ============================================

export const patternTemplates = {
  bodice: {
    name: 'Basic Bodice Block',
    pieces: [
      {
        name: 'Front Bodice',
        points: [
          { x: 100, y: 50, label: 'A - Center Front Neck' },
          { x: 180, y: 40, label: 'B - Shoulder Neck' },
          { x: 240, y: 70, label: 'C - Shoulder Point' },
          { x: 260, y: 130, label: 'D - Armhole Mid' },
          { x: 250, y: 200, label: 'E - Side Bust' },
          { x: 250, y: 300, label: 'F - Side Waist' },
          { x: 190, y: 310, label: 'G - Dart Right' },
          { x: 170, y: 280, label: 'H - Dart Point' },
          { x: 150, y: 310, label: 'I - Dart Left' },
          { x: 100, y: 310, label: 'J - Center Front Waist' },
        ],
        curves: [
          { from: 0, to: 1, type: 'curve', control: { x: 130, y: 35 } },
          { from: 2, to: 3, type: 'curve', control: { x: 260, y: 90 } },
          { from: 3, to: 4, type: 'curve', control: { x: 265, y: 170 } },
        ],
        grainLine: { start: { x: 100, y: 100 }, end: { x: 100, y: 250 } },
        labels: ['CF', 'Front Bodice', 'Cut 1 on fold']
      },
      {
        name: 'Back Bodice',
        points: [
          { x: 400, y: 50, label: 'A - Center Back Neck' },
          { x: 470, y: 45, label: 'B - Shoulder Neck' },
          { x: 530, y: 75, label: 'C - Shoulder Point' },
          { x: 545, y: 130, label: 'D - Armhole Mid' },
          { x: 540, y: 200, label: 'E - Side Bust' },
          { x: 540, y: 300, label: 'F - Side Waist' },
          { x: 475, y: 310, label: 'G - Dart Right' },
          { x: 465, y: 250, label: 'H - Dart Point' },
          { x: 455, y: 310, label: 'I - Dart Left' },
          { x: 400, y: 310, label: 'J - Center Back Waist' },
        ],
        curves: [
          { from: 0, to: 1, type: 'curve', control: { x: 425, y: 40 } },
          { from: 2, to: 3, type: 'curve', control: { x: 550, y: 95 } },
          { from: 3, to: 4, type: 'curve', control: { x: 555, y: 170 } },
        ],
        grainLine: { start: { x: 400, y: 100 }, end: { x: 400, y: 250 } },
        labels: ['CB', 'Back Bodice', 'Cut 1 on fold']
      }
    ],
    instructions: [
      'Start with your body measurements: Bust, Waist, Shoulder width, Back length',
      'Draw the center front line vertically',
      'Mark the bust line and waist line horizontally',
      'Plot shoulder points using shoulder width measurement',
      'Draw the armhole curve using a French curve',
      'Add bust dart from side seam pointing to bust apex',
      'Add waist darts for shaping',
      'True all seam lines and check measurements'
    ]
  },
  skirt: {
    name: 'Basic Skirt Block',
    pieces: [
      {
        name: 'Front Skirt',
        points: [
          { x: 100, y: 50, label: 'A - Center Front Waist' },
          { x: 150, y: 52, label: 'B - Dart Right' },
          { x: 160, y: 90, label: 'C - Dart Point' },
          { x: 170, y: 52, label: 'D - Dart Left' },
          { x: 250, y: 55, label: 'E - Side Waist' },
          { x: 260, y: 120, label: 'F - Hip Line Side' },
          { x: 260, y: 350, label: 'G - Side Hem' },
          { x: 100, y: 350, label: 'H - Center Front Hem' },
        ],
        curves: [
          { from: 0, to: 1, type: 'curve', control: { x: 125, y: 48 } },
          { from: 3, to: 4, type: 'curve', control: { x: 210, y: 48 } },
        ],
        grainLine: { start: { x: 100, y: 80 }, end: { x: 100, y: 300 } },
        labels: ['CF', 'Front Skirt', 'Cut 1 on fold']
      }
    ],
    instructions: [
      'Measurements needed: Waist, Hip, Hip depth, Skirt length',
      'Draw center front line to desired length',
      'Mark hip line at hip depth from waist',
      'Plot half front hip width at hip line',
      'Connect side seam with gentle curve through hip',
      'Calculate and add front waist dart',
      'Add seam and hem allowances'
    ]
  },
  sleeve: {
    name: 'Basic Sleeve Block',
    pieces: [
      {
        name: 'Sleeve',
        points: [
          { x: 200, y: 50, label: 'A - Crown' },
          { x: 280, y: 80, label: 'B - Front Crown' },
          { x: 310, y: 140, label: 'C - Front Bicep' },
          { x: 300, y: 350, label: 'D - Front Wrist' },
          { x: 200, y: 355, label: 'E - Center Wrist' },
          { x: 100, y: 350, label: 'F - Back Wrist' },
          { x: 90, y: 140, label: 'G - Back Bicep' },
          { x: 120, y: 80, label: 'H - Back Crown' },
        ],
        curves: [
          { from: 0, to: 1, type: 'curve', control: { x: 245, y: 55 } },
          { from: 1, to: 2, type: 'curve', control: { x: 305, y: 105 } },
          { from: 7, to: 0, type: 'curve', control: { x: 155, y: 55 } },
          { from: 6, to: 7, type: 'curve', control: { x: 95, y: 105 } },
        ],
        grainLine: { start: { x: 200, y: 80 }, end: { x: 200, y: 300 } },
        labels: ['Sleeve', 'Cut 2', 'Grain Line ↕']
      }
    ],
    instructions: [
      'Measurements: Arm length, Bicep circumference, Wrist circumference',
      'The sleeve cap must match the armhole measurement (with ease)',
      'Crown height determines how much the sleeve cap is raised',
      'Draw front and back crown curves differently (front is shallower)',
      'Taper from bicep to wrist for a fitted sleeve',
      'Add ease notches to match bodice armhole notches'
    ]
  }
}

export const fabricSwatches = [
  {
    id: 'cotton-poplin',
    name: 'Cotton Poplin',
    category: 'Woven - Natural',
    weight: 'Light-Medium',
    drape: 'Crisp',
    stretch: 'None',
    texture: 'Smooth',
    opacity: 'Opaque',
    uses: ['Shirts', 'Dresses', 'Linings'],
    color: '#f5f0e8',
    pattern: 'plain',
    careInstructions: 'Machine wash warm, tumble dry low, iron medium heat',
    designTips: 'Great for structured designs. Takes prints beautifully. Easy to sew.',
    priceRange: '$'
  },
  {
    id: 'silk-charmeuse',
    name: 'Silk Charmeuse',
    category: 'Woven - Natural',
    weight: 'Light',
    drape: 'Very Fluid',
    stretch: 'Slight bias stretch',
    texture: 'Smooth, Lustrous',
    opacity: 'Semi-opaque',
    uses: ['Evening wear', 'Blouses', 'Lingerie', 'Linings'],
    color: '#efe5d5',
    pattern: 'satin',
    careInstructions: 'Dry clean or hand wash cold, hang dry',
    designTips: 'Beautiful on the bias. Use French seams. Pin within seam allowances only.',
    priceRange: '$$$$'
  },
  {
    id: 'denim',
    name: 'Denim (Medium Weight)',
    category: 'Woven - Natural',
    weight: 'Medium-Heavy',
    drape: 'Stiff',
    stretch: 'None (unless stretch blend)',
    texture: 'Twill weave, visible diagonal',
    opacity: 'Opaque',
    uses: ['Jeans', 'Jackets', 'Skirts', 'Bags'],
    color: '#4a6fa5',
    pattern: 'twill',
    careInstructions: 'Machine wash cold, tumble dry low, darkens with washing',
    designTips: 'Use flat-fell seams. Use denim needles. Topstitch for authentic look.',
    priceRange: '$$'
  },
  {
    id: 'chiffon',
    name: 'Silk Chiffon',
    category: 'Woven - Natural',
    weight: 'Very Light',
    drape: 'Very Fluid',
    stretch: 'None',
    texture: 'Sheer, Soft',
    opacity: 'Transparent',
    uses: ['Overlays', 'Scarves', 'Evening wear', 'Sleeves'],
    color: '#f8e8e8',
    pattern: 'plain',
    careInstructions: 'Dry clean recommended. Very delicate.',
    designTips: 'Layer for opacity. Use French seams or rolled hems. Cut with tissue paper underneath.',
    priceRange: '$$$'
  },
  {
    id: 'wool-crepe',
    name: 'Wool Crepe',
    category: 'Woven - Natural',
    weight: 'Medium',
    drape: 'Moderate',
    stretch: 'Slight',
    texture: 'Matte, Slightly pebbly',
    opacity: 'Opaque',
    uses: ['Suits', 'Dresses', 'Trousers', 'Skirts'],
    color: '#2c2c2c',
    pattern: 'crepe',
    careInstructions: 'Dry clean. Steam to remove wrinkles.',
    designTips: 'Excellent for tailoring. Drapes well in skirts. Takes darts beautifully.',
    priceRange: '$$$'
  },
  {
    id: 'jersey',
    name: 'Cotton Jersey',
    category: 'Knit - Natural',
    weight: 'Light-Medium',
    drape: 'Moderate',
    stretch: 'Good (horizontal)',
    texture: 'Smooth',
    opacity: 'Semi-opaque',
    uses: ['T-shirts', 'Dresses', 'Casual wear'],
    color: '#e8e8e8',
    pattern: 'knit',
    careInstructions: 'Machine wash warm, tumble dry low',
    designTips: 'Use ballpoint needles. Stretch stitches for seams. No need for closures in many designs.',
    priceRange: '$'
  },
  {
    id: 'taffeta',
    name: 'Silk Taffeta',
    category: 'Woven - Natural',
    weight: 'Light-Medium',
    drape: 'Crisp',
    stretch: 'None',
    texture: 'Smooth, Rustling',
    opacity: 'Opaque',
    uses: ['Ball gowns', 'Evening wear', 'Structural designs'],
    color: '#c9a0dc',
    pattern: 'plain',
    careInstructions: 'Dry clean only. Wrinkles are character.',
    designTips: 'Perfect for volume and structure. Makes beautiful full skirts. Water-stains easily.',
    priceRange: '$$$'
  },
  {
    id: 'velvet',
    name: 'Silk Velvet',
    category: 'Woven - Natural',
    weight: 'Medium',
    drape: 'Fluid',
    stretch: 'Slight',
    texture: 'Soft pile, Luxurious',
    opacity: 'Opaque',
    uses: ['Evening wear', 'Jackets', 'Accessories'],
    color: '#800020',
    pattern: 'pile',
    careInstructions: 'Dry clean. Press on wrong side with velvet board.',
    designTips: 'Cut all pieces in same nap direction. Use walking foot. Looks different in different light angles.',
    priceRange: '$$$$'
  }
]

export const stitchTypes = [
  {
    id: 'running',
    name: 'Running Stitch',
    difficulty: 1,
    category: 'Basic',
    description: 'The simplest stitch. Needle goes in and out at regular intervals.',
    uses: ['Basting', 'Gathering', 'Quilting', 'Temporary hold'],
    steps: [
      'Thread needle and knot end',
      'Bring needle up from back of fabric',
      'Insert needle 3-5mm ahead',
      'Bring needle up 3-5mm further',
      'Repeat for even, regular stitches'
    ],
    pattern: [[0,0], [5,0], [5,1], [10,1], [10,0], [15,0], [15,1], [20,1]]
  },
  {
    id: 'backstitch',
    name: 'Backstitch',
    difficulty: 2,
    category: 'Basic',
    description: 'Strongest hand stitch. Creates a continuous line similar to machine stitching.',
    uses: ['Seams', 'Repairs', 'Outlines', 'Permanent stitching'],
    steps: [
      'Bring needle up one stitch length from start',
      'Insert needle at start point (going backward)',
      'Bring needle up one stitch ahead of current position',
      'Insert needle at end of previous stitch',
      'Continue: always going back to meet the last stitch'
    ],
    pattern: [[0,0], [5,0], [5,1], [0,1], [0,0], [10,0], [10,1], [5,1]]
  },
  {
    id: 'slip-stitch',
    name: 'Slip Stitch',
    difficulty: 3,
    category: 'Finishing',
    description: 'Nearly invisible stitch used for hems and closing openings.',
    uses: ['Invisible hems', 'Lining attachment', 'Closing openings'],
    steps: [
      'Hide knot inside fold of fabric',
      'Pick up tiny bit (1-2 threads) of flat fabric',
      'Slide needle through fold for 5-8mm',
      'Pick up another tiny bit of flat fabric',
      'Continue alternating: fold, flat, fold, flat'
    ],
    pattern: [[0,0], [2,2], [8,2], [10,0], [12,2], [18,2], [20,0]]
  },
  {
    id: 'blanket',
    name: 'Blanket Stitch',
    difficulty: 2,
    category: 'Decorative',
    description: 'Looped stitch for finishing edges and decorative purposes.',
    uses: ['Edge finishing', 'Appliqué', 'Decorative borders'],
    steps: [
      'Bring needle up at edge of fabric',
      'Insert needle above, perpendicular to edge',
      'Bring needle out at edge, with thread under needle',
      'Pull through to form loop at edge',
      'Repeat at regular intervals'
    ],
    pattern: [[0,10], [0,0], [0,10], [5,10], [5,0], [5,10], [10,10], [10,0], [10,10]]
  },
  {
    id: 'cross-stitch',
    name: 'Cross Stitch',
    difficulty: 2,
    category: 'Decorative',
    description: 'X-shaped stitch used for decorative work and securing layers.',
    uses: ['Embroidery', 'Securing interfacing', 'Decorative detail'],
    steps: [
      'Bring needle up at lower left',
      'Insert at upper right (first half of X)',
      'Bring up at lower right',
      'Insert at upper left (completes X)',
      'All top stitches should slant the same direction'
    ],
    pattern: [[0,0], [5,5], [5,0], [0,5], [7,0], [12,5], [12,0], [7,5]]
  },
  {
    id: 'catch-stitch',
    name: 'Catch Stitch (Herringbone)',
    difficulty: 3,
    category: 'Finishing',
    description: 'Flexible stitch that allows stretch. Used for hems on stretch fabrics.',
    uses: ['Stretch hems', 'Interfacing', 'Flexible joins'],
    steps: [
      'Work left to right (or right to left for left-handed)',
      'Take small stitch in upper layer, moving right',
      'Take small stitch in lower layer, moving right',
      'Creates crossed pattern between the two layers',
      'Keep tension loose for stretch'
    ],
    pattern: [[0,0], [5,5], [3,5], [8,0], [6,0], [11,5], [9,5], [14,0]]
  }
]
