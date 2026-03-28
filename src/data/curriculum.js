// ============================================
// VOID FASHION ACADEMY — Complete Curriculum
// From absolute zero to Hollywood-level design
// ============================================

export const levels = [
  { id: 'foundation', name: 'Foundation', color: '#2e7d32', icon: '🌱', description: 'Build unshakeable basics' },
  { id: 'core', name: 'Core Skills', color: '#ef6c00', icon: '🔧', description: 'Master essential techniques' },
  { id: 'pattern', name: 'Pattern Mastery', color: '#c62828', icon: '✂️', description: 'Create any pattern' },
  { id: 'design', name: 'Design Thinking', color: '#6a1b9a', icon: '🧠', description: 'Think like a designer' },
  { id: 'master', name: 'Master Class', color: '#1a1a2e', icon: '👑', description: 'Hollywood-level expertise' },
]

export const modules = [
  // ========================
  // LEVEL 1: FOUNDATION
  // ========================
  {
    id: 'intro-fashion',
    level: 'foundation',
    order: 1,
    title: 'Introduction to Fashion Design',
    subtitle: 'Understanding the world of fashion',
    icon: '👗',
    duration: '2 hours',
    description: 'Begin your journey by understanding what fashion design truly is—not just making clothes, but expressing ideas, culture, and identity through fabric and form.',
    keyLearnings: [
      'What is fashion design vs. clothing design',
      'History of fashion — key movements and designers',
      'Fashion industry structure: from concept to consumer',
      'Types of fashion: haute couture, ready-to-wear, fast fashion',
      'Your designer mindset: observation, curiosity, and vision'
    ],
    lessons: [
      {
        id: 'intro-1',
        title: 'What is Fashion Design?',
        type: 'theory',
        duration: '15 min',
        content: {
          sections: [
            {
              title: 'Fashion Design: More Than Making Clothes',
              text: 'Fashion design is the art of applying design, aesthetics, clothing construction, and natural beauty to clothing and accessories. It\'s about telling a story through fabric, silhouette, and color. A fashion designer doesn\'t just sew—they envision, create, and communicate.',
              keyPoint: 'Think of fashion design as visual storytelling. Every garment tells a story about the person wearing it.'
            },
            {
              title: 'The Three Pillars of Fashion Design',
              text: 'Every great design rests on three pillars: 1) FORM — the shape and silhouette, 2) FUNCTION — how it works on the body, 3) FEELING — the emotion it evokes. Master these three, and you can design anything.',
              tip: 'When you look at any garment, ask yourself: What is its form? How does it function? What feeling does it create?'
            },
            {
              title: 'Fashion vs. Style vs. Trend',
              text: 'Fashion is the industry and the art form. Style is personal—it\'s how an individual expresses themselves. Trends are temporary movements within fashion. Great designers understand all three but focus on creating timeless pieces that transcend trends.',
              exercise: 'Look at 5 outfits around you. For each one, identify: Is it following a trend? Does it express personal style? What story does it tell?'
            }
          ]
        }
      },
      {
        id: 'intro-2',
        title: 'History of Fashion: Key Movements',
        type: 'theory',
        duration: '20 min',
        content: {
          sections: [
            {
              title: 'Ancient to Medieval: Function Meets Status',
              text: 'Fashion began when humans first draped fabric for both protection and expression. Ancient Egyptians used linen; Greeks created the draped chiton; Romans the toga. Clothing indicated social status long before it became art.',
              keyPoint: 'Understanding history helps you see why certain silhouettes feel "right" — they\'ve been refined over thousands of years.'
            },
            {
              title: 'The Renaissance to Victorian Era',
              text: 'The Renaissance brought structured garments, corsets, and elaborate embroidery. The Victorian era introduced fashion magazines and the first "fashion houses." Charles Frederick Worth became the first true fashion designer in the 1850s.',
              tip: 'Worth\'s innovation: He was the first to put labels in garments and show collections on live models. This is the birth of fashion as we know it.'
            },
            {
              title: '20th Century Revolution',
              text: 'Coco Chanel freed women from corsets. Dior\'s "New Look" defined post-war elegance. The 1960s brought youth culture (Mary Quant, miniskirts). The 1980s gave us power dressing. The 1990s brought minimalism (Calvin Klein) and deconstruction (Margiela).',
              exercise: 'Research one designer from each decade. Note their signature silhouette, fabric choices, and the story their clothes told.'
            },
            {
              title: '21st Century: Democracy and Technology',
              text: 'Fashion is now global and digital. Fast fashion democratized style but raised sustainability concerns. 3D printing, AI design, and virtual fashion are reshaping the industry. The future belongs to designers who combine traditional skills with new technology.',
              keyPoint: 'You are entering fashion design at the most exciting time in history. The tools are more accessible, the audience is global, and the possibilities are limitless.'
            }
          ]
        }
      },
      {
        id: 'intro-3',
        title: 'The Fashion Industry Map',
        type: 'interactive',
        duration: '15 min',
        content: {
          sections: [
            {
              title: 'From Concept to Consumer',
              text: 'Understanding the full pipeline: Inspiration → Research → Sketching → Pattern Making → Toile/Muslin → Sample → Production → Marketing → Retail. Each step requires different skills, and a great designer understands them all.',
              interactive: 'industry-map'
            },
            {
              title: 'Types of Fashion Design',
              text: 'Haute Couture: One-of-a-kind, handmade luxury. Ready-to-Wear (Prêt-à-Porter): Designer quality, factory-made. Bridge: Between designer and mass market. Mass Market: Affordable fashion for everyone. Each has different design constraints and creativity levels.',
              keyPoint: 'Hollywood red carpet = Haute Couture + Custom. This is the highest level, where every stitch is deliberate and every detail tells a story.'
            }
          ]
        }
      },
      {
        id: 'intro-4',
        title: 'Developing Your Designer Eye',
        type: 'practice',
        duration: '20 min',
        content: {
          sections: [
            {
              title: 'The Observation Habit',
              text: 'Great designers are great observers. They notice how fabric falls, how light catches a fold, how a collar frames a face. Start training your eye TODAY by actively observing the clothes around you.',
              exercise: 'For the next 7 days, photograph one interesting clothing detail each day. It could be an unusual seam, an interesting button, a unique collar shape. Write one sentence about why it caught your eye.'
            },
            {
              title: 'Analyzing What You See',
              text: 'When you see a garment you love (or hate), break it down: Silhouette (overall shape), Fabric (material and drape), Color (palette and combinations), Details (buttons, seams, finishing), Fit (how it relates to the body).',
              tip: 'Use the SFCDF framework: Silhouette, Fabric, Color, Details, Fit. Apply this to every garment you analyze.'
            },
            {
              title: 'Your Design Journal',
              text: 'Start a design journal today. Sketch, paste inspiration images, write observations, note color combinations you love. This becomes your personal design library. Every great designer has one.',
              interactive: 'drawing-canvas'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'basic-drawing',
    level: 'foundation',
    order: 2,
    title: 'Basic Drawing & Sketching',
    subtitle: 'Your pencil is your first tool',
    icon: '✏️',
    duration: '4 hours',
    description: 'Learn to draw fashion figures and communicate your ideas visually. You don\'t need to be an artist—you need to be clear.',
    keyLearnings: [
      'Basic line types and what they communicate',
      'Drawing tools and materials for fashion',
      'The fashion figure: 9-head proportion system',
      'Quick gesture sketching for capturing ideas',
      'Drawing different garment types on figures'
    ],
    lessons: [
      {
        id: 'draw-1',
        title: 'Lines That Speak: Foundation Strokes',
        type: 'practice',
        duration: '25 min',
        content: {
          sections: [
            {
              title: 'Every Great Design Starts with a Line',
              text: 'In fashion design, lines are not just marks on paper—they communicate. A straight line says "structured, formal." A curved line says "soft, feminine." A jagged line says "edgy, bold." Learning to control your lines is the first step to communicating your design ideas.',
              keyPoint: 'Practice line quality daily. Confident, decisive lines make your sketches look professional. Hesitant, scratchy lines make even great ideas look amateur.'
            },
            {
              title: 'The 7 Essential Line Types',
              text: '1) STRAIGHT LINES — structure, tailoring\n2) CURVED LINES — softness, draping\n3) DIAGONAL LINES — movement, dynamism\n4) THICK LINES — emphasis, weight\n5) THIN LINES — delicacy, detail\n6) DASHED LINES — hidden details, construction\n7) FLOWING LINES — fabric movement, elegance',
              interactive: 'drawing-canvas',
              canvasMode: 'line-practice'
            },
            {
              title: 'Practice Exercise: Line Confidence',
              text: 'Draw each line type 20 times. Focus on: Starting and ending with confidence (no trailing off), maintaining consistent pressure, and varying the speed. Slow = thick, controlled. Fast = thin, energetic.',
              exercise: 'Fill an entire page with parallel lines. Then curves. Then combinations. The goal is muscle memory, not perfection.'
            }
          ]
        }
      },
      {
        id: 'draw-2',
        title: 'The Fashion Figure: 9-Head System',
        type: 'interactive',
        duration: '30 min',
        content: {
          sections: [
            {
              title: 'Why Fashion Figures Are Different',
              text: 'Real human bodies are about 7.5 heads tall. Fashion figures are 9-10 heads tall. Why? Because elongated proportions make garments look more elegant and show design details better. This is the industry standard.',
              keyPoint: 'The 9-head system is your template. Once you master it, you can sketch any pose, any body type, any garment.'
            },
            {
              title: 'Building the 9-Head Figure Step by Step',
              text: 'Head 1: The head itself\nHead 2: Chin to mid-chest (bust line)\nHead 3: Mid-chest to waist\nHead 4: Waist to hip/crotch\nHead 5: Hip to mid-thigh\nHead 6: Mid-thigh to just above knee\nHead 7: Above knee to mid-calf\nHead 8: Mid-calf to ankle\nHead 9: Ankle to floor',
              interactive: 'body-proportions'
            },
            {
              title: 'Simplified Fashion Figure',
              text: 'Start with the SKELETON method: Draw a vertical line (balance line). Mark 9 equal segments. Add an oval for the head, horizontal lines for shoulders (1.5 heads wide) and hips (1 head wide). Connect with simple curves for torso. Add tube-like legs and arms.',
              tip: 'Draw 10 figures every day for a week. By day 3, you\'ll have the proportions memorized. By day 7, you\'ll be able to sketch a figure in under 2 minutes.'
            }
          ]
        }
      },
      {
        id: 'draw-3',
        title: 'Gesture Sketching: Capture the Idea Fast',
        type: 'practice',
        duration: '20 min',
        content: {
          sections: [
            {
              title: 'Speed Over Perfection',
              text: 'Gesture sketching is about capturing the ESSENCE of a pose or design in 30-60 seconds. It trains your brain to see the big picture before the details. Professional designers use gesture sketches to explore dozens of ideas quickly.',
              exercise: 'Set a timer for 30 seconds. Draw a complete fashion figure. Repeat 10 times. Don\'t worry about accuracy—capture the energy and movement.'
            },
            {
              title: 'The S-Curve: Secret of Dynamic Poses',
              text: 'The most flattering fashion poses use an S-curve through the body. One hip higher, opposite shoulder higher, creating a natural, dynamic silhouette. This contrapposto stance has been used since ancient Greek sculpture.',
              interactive: 'drawing-canvas',
              canvasMode: 'gesture'
            }
          ]
        }
      },
      {
        id: 'draw-4',
        title: 'Drawing Garments on Figures',
        type: 'practice',
        duration: '30 min',
        content: {
          sections: [
            {
              title: 'Fabric Follows the Body',
              text: 'When drawing garments, remember: Fabric follows gravity and the body\'s curves. Tight garments follow body contours closely. Loose garments create folds that hang from support points (shoulders, hips, bust).',
              keyPoint: 'Support points are where fabric touches the body. Between support points, fabric falls and creates folds. Understanding this makes your drawings realistic.'
            },
            {
              title: 'Drawing Different Garment Types',
              text: 'TOPS: Start from shoulders/neckline, follow body to hem. SKIRTS: Start from waist, show how fabric flows or flares. PANTS: Follow leg shape, show creases at knee and ankle. DRESSES: Combine top and bottom, showing where the garment touches the body.',
              interactive: 'drawing-canvas',
              canvasMode: 'garment'
            },
            {
              title: 'Fabric Texture in Sketches',
              text: 'Different fabrics look different in sketches: Silk = smooth, flowing lines with minimal folds. Denim = stiff, angular folds. Chiffon = many small, soft folds. Leather = rigid shapes with minimal draping. Knit = stretchy, body-hugging curves.',
              tip: 'Practice drawing the same garment in 3 different fabrics. This teaches you that fabric choice fundamentally changes design appearance.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'fabric-textiles',
    level: 'foundation',
    order: 3,
    title: 'Understanding Fabrics & Textiles',
    subtitle: 'Know your materials inside out',
    icon: '🧵',
    duration: '3 hours',
    description: 'Fabric is the medium of fashion design. Understanding different textiles, their properties, and behavior is essential for creating successful garments.',
    keyLearnings: [
      'Natural vs. synthetic fibers',
      'Fabric construction: woven, knit, non-woven',
      'Key fabric properties: drape, weight, stretch, texture',
      'Matching fabrics to designs',
      'Fabric grain and its importance in pattern making'
    ],
    lessons: [
      {
        id: 'fabric-1',
        title: 'Fiber Types: Natural vs. Synthetic',
        type: 'interactive',
        duration: '25 min',
        content: {
          sections: [
            {
              title: 'Natural Fibers: From Nature to Fashion',
              text: 'COTTON: The workhorse of fashion. Breathable, durable, versatile. Used in everything from t-shirts to haute couture.\nSILK: The luxury fiber. Smooth, lustrous, drapes beautifully. The gold standard for evening wear.\nWOOL: Nature\'s temperature regulator. Warm, resilient, shapes well. Essential for tailoring.\nLINEN: The summer fiber. Cool, crisp, gets softer with washing. Beautiful wrinkles are part of its charm.',
              interactive: 'fabric-explorer'
            },
            {
              title: 'Synthetic Fibers: Human Innovation',
              text: 'POLYESTER: Wrinkle-resistant, durable, versatile. The most-used fiber in the world.\nNYLON: Strong, elastic, lightweight. Great for activewear and hosiery.\nSPANDEX/ELASTANE: The stretch fiber. Usually blended with others for comfort and fit.\nRAYON/VISCOSE: Semi-synthetic, made from wood pulp. Drapes like silk at a fraction of the cost.',
              tip: 'Great designers don\'t judge fibers as "good" or "bad." Each has its purpose. Hollywood costumes often blend natural and synthetic fibers for the best performance.'
            }
          ]
        }
      },
      {
        id: 'fabric-2',
        title: 'Fabric Construction Methods',
        type: 'interactive',
        duration: '20 min',
        content: {
          sections: [
            {
              title: 'Woven Fabrics',
              text: 'Created by interlacing two sets of yarns (warp and weft) at right angles. Types: Plain weave (basic, stable), Twill weave (diagonal pattern, like denim), Satin weave (smooth, shiny surface). Woven fabrics have three grains: lengthwise (warp), crosswise (weft), and bias (diagonal).',
              keyPoint: 'The BIAS (45° diagonal) is magical in fashion design. Fabric cut on the bias drapes and stretches beautifully. Madeleine Vionnet revolutionized fashion by mastering bias cutting in the 1920s.'
            },
            {
              title: 'Knit Fabrics',
              text: 'Created by interlocking loops of yarn. Types: Jersey (smooth, t-shirt fabric), Rib knit (stretchy, used for cuffs), Interlock (smooth both sides), French terry (sweatshirt inside). Knits have built-in stretch and require different pattern-making techniques.',
              interactive: 'fabric-explorer'
            },
            {
              title: 'Non-Woven Fabrics',
              text: 'Made by bonding or felting fibers together without weaving or knitting. Examples: Felt, interfacing, leather, vinyl. These materials don\'t have grain and don\'t fray, which changes how you work with them.',
              exercise: 'Examine 10 garments in your wardrobe. Identify each as woven, knit, or non-woven. Check the labels for fiber content. Notice how the construction method affects the garment\'s feel and movement.'
            }
          ]
        }
      },
      {
        id: 'fabric-3',
        title: 'Fabric Properties & Selection',
        type: 'practice',
        duration: '20 min',
        content: {
          sections: [
            {
              title: 'The 5 Key Properties',
              text: '1) DRAPE — How fabric falls and flows (stiff vs. fluid)\n2) WEIGHT — Light, medium, or heavy (affects structure)\n3) STRETCH — How much it gives (affects fit and comfort)\n4) TEXTURE — Surface feel and visual interest\n5) OPACITY — Transparent, translucent, or opaque',
              keyPoint: 'Professional designers test fabric by holding it up, draping it over their arm, and bunching it in their hand. These simple tests tell you 80% of what you need to know.'
            },
            {
              title: 'Matching Fabric to Design',
              text: 'STRUCTURED designs (blazers, corsets) → Firm fabrics: wool suiting, canvas, duchess satin\nFLOWING designs (evening gowns, skirts) → Fluid fabrics: silk charmeuse, chiffon, crepe\nFITTED designs (bodycon, leggings) → Stretch fabrics: jersey, ponte, spandex blends\nVOLUMINOUS designs (ball gowns, puffed sleeves) → Crisp fabrics: taffeta, organza, tulle',
              tip: 'Pro trick: When you see a design you love, figure out the fabric FIRST. The fabric choice makes or breaks a design. A wrong fabric can make a great design look terrible.'
            },
            {
              title: 'Understanding Grain Lines',
              text: 'LENGTHWISE GRAIN (warp): Runs parallel to the selvage. Strongest direction. Most garment pieces are cut on this grain.\nCROSSWISE GRAIN (weft): Runs perpendicular to selvage. Slightly more stretch.\nBIAS: 45° to selvage. Maximum stretch and drape. Used for bias-cut garments, binding, and decorative effects.\nGRAIN LINE on patterns: The arrow that tells you how to place the pattern on fabric.',
              exercise: 'Take a square piece of fabric. Pull it lengthwise, crosswise, and on the bias. Feel the difference in stretch and behavior. This understanding is fundamental to pattern making.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'color-theory',
    level: 'foundation',
    order: 4,
    title: 'Color Theory for Fashion',
    subtitle: 'Master the language of color',
    icon: '🎨',
    duration: '3 hours',
    description: 'Color is the first thing people notice about a garment. Learn how to use color like a professional to create mood, tell stories, and flatter every skin tone.',
    keyLearnings: [
      'Color wheel fundamentals',
      'Color harmonies and combinations',
      'Color psychology in fashion',
      'Seasonal color analysis',
      'Building color palettes for collections'
    ],
    lessons: [
      {
        id: 'color-1',
        title: 'The Color Wheel & Relationships',
        type: 'interactive',
        duration: '25 min',
        content: {
          sections: [
            {
              title: 'Understanding the Color Wheel',
              text: 'The color wheel is your most important color tool. PRIMARY colors (red, blue, yellow) cannot be mixed from others. SECONDARY colors (orange, green, violet) are mixed from primaries. TERTIARY colors are mixed from primary + secondary.',
              interactive: 'color-theory'
            },
            {
              title: 'Color Properties: Hue, Value, Saturation',
              text: 'HUE: The pure color itself (red, blue, etc.)\nVALUE: How light or dark (tint = add white, shade = add black)\nSATURATION: How intense or muted (pure vs. grayed)\nMastering these three properties lets you create any color you can imagine.',
              keyPoint: 'In fashion, value contrast is more important than color choice. High contrast = dramatic. Low contrast = subtle, sophisticated.'
            },
            {
              title: 'Color Harmonies',
              text: 'COMPLEMENTARY: Opposite colors (red + green). Bold, dynamic.\nANALOGOUS: Adjacent colors (blue + green + teal). Harmonious, elegant.\nTRIADIC: Three equally spaced colors. Vibrant, balanced.\nMONOCHROMATIC: One color in different values. Sophisticated, cohesive.\nSPLIT COMPLEMENTARY: One color + two adjacent to its complement. Nuanced.',
              exercise: 'Create 5 color palettes (one for each harmony type) using the interactive color tool. Save ones that feel "fashion-forward" to you.'
            }
          ]
        }
      },
      {
        id: 'color-2',
        title: 'Color Psychology & Fashion',
        type: 'theory',
        duration: '20 min',
        content: {
          sections: [
            {
              title: 'What Colors Communicate',
              text: 'RED: Power, passion, confidence\nBLACK: Sophistication, mystery, authority\nWHITE: Purity, freshness, minimalism\nBLUE: Trust, calm, professionalism\nGREEN: Nature, growth, freshness\nYELLOW: Energy, optimism, warmth\nPURPLE: Luxury, creativity, royalty\nPINK: Romance, playfulness, tenderness',
              keyPoint: 'Hollywood costume designers use color psychology deliberately. Think of how the red dress always makes a statement, or how the villain often wears black or deep purple.'
            },
            {
              title: 'Building a Collection Palette',
              text: 'A fashion collection typically uses: 2-3 CORE colors (appear in most pieces), 1-2 ACCENT colors (add pop and interest), 1-2 NEUTRAL bases (black, white, beige, navy). The ratio: 60% core, 25% accent, 15% neutral.',
              tip: 'Start with a mood or emotion. What do you want people to FEEL? Then choose colors that evoke that feeling. This is thinking like a designer.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'body-proportions',
    level: 'foundation',
    order: 5,
    title: 'Body Proportions & Figure Drawing',
    subtitle: 'Understand the canvas you design for',
    icon: '🧍',
    duration: '3 hours',
    description: 'The human body is your canvas. Understanding its proportions, movement, and diversity is essential for creating garments that fit beautifully and flatter every body.',
    keyLearnings: [
      'Standard body measurements and sizing',
      'Body shapes and how to design for each',
      'Fashion figure vs. real body proportions',
      'Movement and how garments respond to it',
      'Inclusive design: all bodies, all sizes'
    ],
    lessons: [
      {
        id: 'body-1',
        title: 'Understanding Body Measurements',
        type: 'interactive',
        duration: '25 min',
        content: {
          sections: [
            {
              title: 'Key Measurement Points',
              text: 'Essential measurements for pattern making:\n• BUST/CHEST: Fullest part of the chest\n• WAIST: Narrowest point of the torso\n• HIP: Fullest part of the hip/seat\n• SHOULDER: From neck point to shoulder point\n• BACK LENGTH: Nape to waist\n• ARM LENGTH: Shoulder to wrist\n• INSEAM: Crotch to ankle',
              interactive: 'body-proportions',
              keyPoint: 'These measurements are the DNA of pattern making. Every pattern piece is derived from body measurements plus ease (extra room for comfort and movement).'
            },
            {
              title: 'Body Shapes & Design Strategies',
              text: 'HOURGLASS: Balanced bust and hips, defined waist. Design strategy: Emphasize the waist, fitted silhouettes work well.\nPEAR: Hips wider than bust. Strategy: Draw attention upward, A-line skirts.\nAPPLE: Fuller middle. Strategy: Empire waists, structured fabrics.\nRECTANGLE: Similar bust, waist, hip. Strategy: Create curves with design details.\nINVERTED TRIANGLE: Broader shoulders. Strategy: Volume below the waist.',
              tip: 'Great designers don\'t "fix" body shapes—they celebrate them. The goal is to make every person feel confident and beautiful.'
            }
          ]
        }
      }
    ]
  },

  // ========================
  // LEVEL 2: CORE SKILLS
  // ========================
  {
    id: 'hand-stitching',
    level: 'core',
    order: 6,
    title: 'Hand Stitching Fundamentals',
    subtitle: 'The foundation of all garment construction',
    icon: '🪡',
    duration: '4 hours',
    description: 'Before machines, there were hands. Understanding hand stitching gives you control, precision, and the ability to finish garments at the highest couture level.',
    keyLearnings: [
      'Essential hand stitches every designer must know',
      'Proper needle and thread selection',
      'Hand-finishing techniques for couture quality',
      'Hemming, basting, and tacking',
      'Decorative hand stitching'
    ],
    lessons: [
      {
        id: 'stitch-1',
        title: 'Essential Hand Stitches',
        type: 'interactive',
        duration: '30 min',
        content: {
          sections: [
            {
              title: 'The 10 Stitches Every Designer Must Know',
              text: '1) RUNNING STITCH: Basic in-out stitch. For basting and gathering.\n2) BACKSTITCH: Strongest hand stitch. Mimics machine stitching.\n3) SLIP STITCH: Invisible stitch for hems and linings.\n4) BLANKET STITCH: For edges and decorative finishing.\n5) CROSS STITCH: Decorative and for holding fabric layers.\n6) WHIP STITCH: For joining edges, like seams in felt.\n7) CATCH STITCH: For stretchy hems and interfacing.\n8) BLIND HEM: Invisible hemming technique.\n9) PAD STITCH: For shaping lapels in tailoring.\n10) PICK STITCH: Decorative topstitch for tailored garments.',
              interactive: 'stitch-simulator'
            },
            {
              title: 'Pro Techniques',
              text: 'THREAD LENGTH: Never more than 18 inches (arm\'s length). Longer = tangles.\nKNOT PLACEMENT: Always hide knots between layers.\nTENSION: Consistent, moderate tension. Too tight = puckers. Too loose = gaps.\nNEEDLE ANGLE: 45° gives the neatest stitches.',
              keyPoint: 'Even if you use a machine for 95% of construction, the ability to hand-stitch beautifully separates good designers from great ones. All couture finishing is done by hand.'
            }
          ]
        }
      },
      {
        id: 'stitch-2',
        title: 'Machine Stitching Basics',
        type: 'theory',
        duration: '25 min',
        content: {
          sections: [
            {
              title: 'Understanding Your Sewing Machine',
              text: 'Key parts: NEEDLE (moves up/down, creates stitches), BOBBIN (holds lower thread), PRESSER FOOT (holds fabric flat), FEED DOGS (move fabric forward), TENSION DIAL (controls stitch tightness), STITCH LENGTH (controls stitch size).',
              keyPoint: 'A sewing machine is just a tool. Understanding what it does helps you control it. Every stitch type the machine makes is based on how the top and bottom threads interlock.'
            },
            {
              title: 'Essential Machine Stitches',
              text: 'STRAIGHT STITCH: Your workhorse. Seams, topstitching, gathering.\nZIGZAG STITCH: Stretch seams, raw edge finishing, appliqué.\nBUTTONHOLE STITCH: Automated buttonhole creation.\nOVERLOCK STITCH: Seam finishing (or use a serger).\nBLIND HEM STITCH: Machine-made invisible hems.',
              tip: 'Always test your stitch on a scrap of the SAME fabric before sewing your garment. Different fabrics require different settings.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'basic-pattern',
    level: 'core',
    order: 7,
    title: 'Pattern Making Foundations',
    subtitle: 'The bridge between design and garment',
    icon: '📐',
    duration: '6 hours',
    description: 'Pattern making is the technical heart of fashion design. It transforms a 2D design into 3D reality. Master the basics here, and you can create ANY garment.',
    keyLearnings: [
      'What is a pattern and why it matters',
      'Taking and recording measurements',
      'Basic bodice block (sloper) creation',
      'Basic skirt block creation',
      'Seam allowances, notches, and markings'
    ],
    lessons: [
      {
        id: 'pattern-1',
        title: 'What is a Pattern?',
        type: 'theory',
        duration: '20 min',
        content: {
          sections: [
            {
              title: 'The Blueprint of Fashion',
              text: 'A pattern is a template used to cut fabric pieces that, when sewn together, create a garment. Think of it as the blueprint of a building. Without a good pattern, even the most beautiful design will not fit or look right.',
              keyPoint: 'Pattern making is where art meets engineering. It\'s the most valuable technical skill in fashion design. Designers who can make their own patterns have complete creative control.'
            },
            {
              title: 'Types of Patterns',
              text: 'BLOCK/SLOPER: The master pattern. A basic, close-fitting pattern with no design details. All other patterns are created by modifying blocks.\nWORKING PATTERN: A block modified with design details (darts moved, seam lines added, etc.).\nPRODUCTION PATTERN: The final pattern with seam allowances, notches, grain lines, and all markings ready for cutting.',
              tip: 'Creating accurate blocks is the MOST IMPORTANT skill you\'ll learn. A good block is like a good foundation for a house—everything else depends on it.'
            },
            {
              title: 'Pattern Making Methods',
              text: 'FLAT PATTERN: Working on paper/table. Mathematical and precise. Best for structured garments.\nDRAPINE: Working with fabric on a dress form. Intuitive and creative. Best for fluid designs.\nCOMBINATION: Most professional designers use both methods, choosing the best approach for each design.',
              exercise: 'In the Pattern Studio, practice creating a basic bodice block using the interactive pattern maker. Follow the step-by-step guide.'
            }
          ]
        }
      },
      {
        id: 'pattern-2',
        title: 'Creating a Basic Bodice Block',
        type: 'interactive',
        duration: '45 min',
        content: {
          sections: [
            {
              title: 'The Bodice Block: Your Foundation',
              text: 'The bodice block (also called a bodice sloper) is the most important pattern in your toolbox. From it, you can create any top, blouse, jacket, or dress bodice. We\'ll create one step by step.',
              interactive: 'pattern-maker',
              patternType: 'bodice'
            },
            {
              title: 'Step-by-Step Construction',
              text: 'Step 1: Draw a rectangle using Back Length × Half Bust measurements\nStep 2: Mark bust line, waist line, and hip line positions\nStep 3: Plot shoulder slope and armhole curve\nStep 4: Add darts for bust and waist shaping\nStep 5: Shape the neckline\nStep 6: Refine the curves with a French curve',
              keyPoint: 'Each line in a pattern has a REASON. The dart exists because the flat fabric must accommodate the curve of the bust. Understanding WHY each element exists helps you modify patterns intelligently.'
            },
            {
              title: 'Understanding Darts',
              text: 'Darts are triangular folds sewn into flat fabric to create three-dimensional shape. They take up excess fabric where the body curves. The BUST DART shapes fabric around the bust. The WAIST DART creates the waist curve. Darts can be moved, converted to seams, or replaced with gathers.',
              tip: 'The "dart manipulation" technique is one of the most powerful tools in pattern making. You can move a dart to any position around the bust point, completely changing the design while maintaining the same fit.'
            }
          ]
        }
      },
      {
        id: 'pattern-3',
        title: 'Creating a Basic Skirt Block',
        type: 'interactive',
        duration: '35 min',
        content: {
          sections: [
            {
              title: 'The Skirt Block',
              text: 'The straight skirt block is the foundation for all skirts: A-line, flared, gathered, pleated, pencil, and more. It\'s simpler than the bodice but equally important.',
              interactive: 'pattern-maker',
              patternType: 'skirt'
            },
            {
              title: 'Key Construction Steps',
              text: 'Step 1: Draw a rectangle using Skirt Length × Half Hip\nStep 2: Mark the waist line and hip line\nStep 3: Plot the waist curve (front and back differ)\nStep 4: Add waist darts (front and back)\nStep 5: Shape the side seam with a gentle curve through the hip\nStep 6: Add seam allowances and hem allowance',
              exercise: 'Create a basic skirt block in the Pattern Studio. Then modify it to create: 1) An A-line skirt, 2) A pencil skirt, 3) A flared skirt. See how one block creates endless possibilities!'
            }
          ]
        }
      },
      {
        id: 'pattern-4',
        title: 'Pattern Markings & Notations',
        type: 'theory',
        duration: '20 min',
        content: {
          sections: [
            {
              title: 'The Language of Patterns',
              text: 'Every mark on a pattern communicates something:\n• GRAIN LINE (arrow): Shows fabric grain direction\n• NOTCHES (small triangles): Alignment marks for sewing\n• DOTS: Mark dart points, pocket positions, etc.\n• FOLD LINE (bracket): Place on fabric fold\n• SEAM ALLOWANCE: Extra fabric beyond the seam line\n• CUTTING LINE: The outer line where you cut\n• SEAM LINE: The actual stitching line',
              keyPoint: 'Clear, accurate markings are what separate professional patterns from amateur ones. Take time to mark everything. Future-you will thank present-you.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'garment-construction',
    level: 'core',
    order: 8,
    title: 'Garment Construction Basics',
    subtitle: 'Putting it all together',
    icon: '👔',
    duration: '5 hours',
    description: 'Learn the fundamental techniques for assembling garments from cut fabric pieces. From seams to zippers, master the building blocks of construction.',
    keyLearnings: [
      'Seam types and when to use each',
      'Installing zippers, buttons, and closures',
      'Hemming techniques for different fabrics',
      'Pressing and finishing for professional results',
      'Common construction sequence for different garments'
    ],
    lessons: [
      {
        id: 'construct-1',
        title: 'Seam Types & Techniques',
        type: 'interactive',
        duration: '30 min',
        content: {
          sections: [
            {
              title: 'Essential Seam Types',
              text: 'PLAIN SEAM: Two pieces right sides together, stitched, pressed open. Most common seam.\nFRENCH SEAM: Encloses raw edges inside the seam. For sheer and lightweight fabrics.\nFLAT-FELL SEAM: Double-stitched with raw edges enclosed. For jeans and sportswear.\nPRINCESS SEAM: Curved seam that shapes the garment to the body. Replaces darts.\nLAPPED SEAM: One edge overlaps the other. For non-fraying fabrics and decorative effect.',
              interactive: 'stitch-simulator'
            },
            {
              title: 'The Secret Weapon: Pressing',
              text: 'Pressing is NOT ironing. Ironing moves back and forth. Pressing lifts and places the iron. Every seam must be pressed before the next step. "Press as you go" is the #1 rule of professional garment construction.',
              keyPoint: 'If your garment doesn\'t look professional, 90% of the time the answer is: you didn\'t press enough. Pressing transforms homemade-looking garments into professional ones.'
            }
          ]
        }
      }
    ]
  },

  // ========================
  // LEVEL 3: PATTERN MASTERY
  // ========================
  {
    id: 'womens-patterns',
    level: 'pattern',
    order: 9,
    title: "Women's Wear Patterns",
    subtitle: 'Master every garment type',
    icon: '👚',
    duration: '8 hours',
    description: 'Deep dive into creating patterns for all women\'s garment types: dresses, blouses, jackets, pants, and specialized garments.',
    keyLearnings: [
      'Dress patterns: shift, A-line, fit-and-flare, wrap, sheath',
      'Blouse and top patterns with various necklines and sleeves',
      'Trouser and pant patterns',
      'Jacket and coat patterns',
      'Sleeve types: set-in, raglan, dolman, puffed, bell'
    ],
    lessons: [
      {
        id: 'women-1',
        title: 'Dress Patterns: From Simple to Complex',
        type: 'interactive',
        duration: '40 min',
        content: {
          sections: [
            {
              title: 'The Dress Family Tree',
              text: 'All dresses start from the bodice and skirt blocks joined at the waist:\nSHIFT DRESS: Straight, minimal shaping\nA-LINE: Gradual flare from bust/waist to hem\nFIT-AND-FLARE: Fitted bodice, flared skirt\nSHEATH: Fitted through body with back slit\nWRAP DRESS: Front wraps and ties at waist\nEMPIRE: Seam just below bust, flows to hem\nMAXI/GOWN: Full-length with various silhouettes',
              interactive: 'pattern-maker',
              patternType: 'dress'
            },
            {
              title: 'Neckline Variations',
              text: 'From your basic bodice block, you can create ANY neckline:\nROUND: Classic, safe, versatile\nV-NECK: Elongating, can be shallow or deep\nSCOOP: Wide round neckline, shows collarbone\nSQUARE: Structured, flattering on most body types\nSWEETHEART: Romantic, highlights the décolletage\nBOAT/BATEAU: Wide, shoulder-to-shoulder, elegant\nHALTER: Straps tie behind the neck\nOFF-SHOULDER: Sits below shoulder line\nCOWL: Draped fabric at neckline',
              tip: 'Each neckline change requires adjusting the pattern. The key is understanding which lines to redraw and where the new support points are.'
            }
          ]
        }
      },
      {
        id: 'women-2',
        title: 'Sleeve Mastery',
        type: 'interactive',
        duration: '35 min',
        content: {
          sections: [
            {
              title: 'Understanding Sleeve Types',
              text: 'SET-IN SLEEVE: Separate piece set into armhole. Most common. Various cap heights create different looks.\nRAGLAN SLEEVE: Seam runs from neckline to underarm. Sporty, comfortable.\nDOLMAN/BATWING: Cut as one piece with bodice. Very wide at armhole, narrowing to wrist.\nPUFFED SLEEVE: Gathered at top and/or bottom for volume.\nBELL SLEEVE: Flares from elbow or above.\nBISHOP SLEEVE: Full sleeve gathered into fitted cuff.\nCAP SLEEVE: Very short, covers only shoulder.',
              interactive: 'pattern-maker',
              patternType: 'sleeve'
            },
            {
              title: 'The Sleeve Cap Principle',
              text: 'The sleeve cap must match the armhole in length (with slight ease for shaping). A higher cap = more fitted, structured shoulder. A lower cap = more comfort, casual look. The cap ease (1-2 inches extra) is what creates the rounded shoulder shape.',
              keyPoint: 'Sleeve fitting is where many garments fail. Master the relationship between armhole and sleeve cap, and your garments will always look professional.'
            }
          ]
        }
      },
      {
        id: 'women-3',
        title: 'Trouser Patterns',
        type: 'interactive',
        duration: '40 min',
        content: {
          sections: [
            {
              title: 'Building the Trouser Block',
              text: 'Trousers are more complex than skirts because they must accommodate the crotch curve. Key measurements: Waist, Hip, Crotch depth, Inseam, Outseam. The front and back pieces differ significantly—the back has a longer crotch curve and wider seat.',
              interactive: 'pattern-maker',
              patternType: 'trouser'
            },
            {
              title: 'Trouser Variations',
              text: 'From the basic block:\nSTRAIGHT LEG: Equal width from knee to hem\nTAPERED: Narrower at ankle than knee\nWIDE LEG: Widened from hip to hem\nFLARED: Fitted to knee, flares below\nPALAZZO: Very wide, flowing legs\nJOGGER: Tapered with elasticated cuffs\nCULOTTES: Very wide shorts or cropped pants',
              tip: 'The crotch curve is the hardest part. Test with muslin before cutting your final fabric. A well-fitted crotch curve is the difference between comfortable and uncomfortable pants.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'mens-patterns',
    level: 'pattern',
    order: 10,
    title: "Men's Wear Patterns",
    subtitle: 'The art of tailoring',
    icon: '🤵',
    duration: '6 hours',
    description: 'Men\'s wear is all about precision, fit, and subtle details. Learn the patterns behind shirts, trousers, jackets, and the crown jewel: the suit.',
    keyLearnings: [
      'Men\'s shirt pattern: collar, cuff, body',
      'Men\'s trouser pattern with proper rise and fit',
      'The tailored jacket: structure and construction',
      'Understanding men\'s sizing and proportions',
      'Casual vs. formal menswear construction'
    ],
    lessons: [
      {
        id: 'mens-1',
        title: 'The Perfect Shirt Pattern',
        type: 'interactive',
        duration: '35 min',
        content: {
          sections: [
            {
              title: 'Anatomy of a Dress Shirt',
              text: 'A dress shirt has more pattern pieces than you might think: Front body (left and right differ for placket), Back body (with or without yoke), Yoke, Collar stand, Collar, Cuff, Sleeve, Pocket. Each piece requires precision cutting and assembly.',
              interactive: 'pattern-maker',
              patternType: 'shirt'
            },
            {
              title: 'Collar Construction',
              text: 'The collar is the most noticed part of a shirt. Types: POINT COLLAR: Classic, versatile, works with most tie knots. SPREAD COLLAR: Wider angle, modern look, works with wider tie knots. BUTTON-DOWN: Collar points buttoned to shirt, casual-professional. BAND/MANDARIN: Stand only, no fold-over collar.',
              keyPoint: 'A collar requires three pieces: the collar stand (band around the neck), the collar itself (the fold-over part), and interfacing for structure. The relationship between collar stand height and collar width determines the look.'
            }
          ]
        }
      },
      {
        id: 'mens-2',
        title: 'The Tailored Jacket',
        type: 'theory',
        duration: '40 min',
        content: {
          sections: [
            {
              title: 'The Most Complex Garment',
              text: 'A tailored jacket is considered the most complex garment to construct. It has 30+ pieces and requires techniques from every area of garment construction: precise pattern making, canvas interfacing, pad stitching, buttonholes, welt pockets, and impeccable pressing.',
              keyPoint: 'If you can make a well-fitted tailored jacket, you can make ANYTHING. It is the ultimate test of a fashion designer\'s skills.'
            },
            {
              title: 'Jacket Structure',
              text: 'OUTER SHELL: The fashion fabric you see.\nINTERFACING/CANVAS: The internal structure that gives the jacket shape. Can be fused (glued) or floating (hand-stitched).\nLINING: The inner fabric that allows smooth dressing and protects the construction.\nSHOULDER PADS: Build up the shoulder line.\nThe floating canvas with pad stitching is what separates a $200 jacket from a $2,000 jacket.',
              tip: 'Start with an unstructured, unlined jacket before attempting a fully structured one. Build your skills progressively.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'childrens-patterns',
    level: 'pattern',
    order: 11,
    title: "Children's Wear Patterns",
    subtitle: 'Designing for little ones',
    icon: '🧒',
    duration: '4 hours',
    description: 'Children\'s wear has unique requirements: comfort, safety, easy dressing, and room for growth. Learn to design charming, practical children\'s garments.',
    keyLearnings: [
      'Children\'s sizing and proportions by age',
      'Safety requirements for children\'s clothing',
      'Growth ease and adjustment features',
      'Simple construction methods for small garments',
      'Fun design elements: appliqué, prints, playful details'
    ],
    lessons: [
      {
        id: 'child-1',
        title: "Children's Proportions & Sizing",
        type: 'interactive',
        duration: '25 min',
        content: {
          sections: [
            {
              title: 'How Children\'s Bodies Differ',
              text: 'Children\'s proportions change dramatically with age. Babies: Head is 1/4 of body length. Toddlers: Rounded tummy, short limbs. School age: Proportions begin to normalize. Pre-teen: Closer to adult proportions. You need different blocks for each age group.',
              interactive: 'body-proportions'
            },
            {
              title: 'Design Considerations',
              text: 'SAFETY: No small parts that can detach. No long cords or ties. Flame-resistant sleepwear.\nCOMFORT: Soft fabrics, flat seams, stretchy materials.\nPRACTICALITY: Easy to put on/take off. Machine washable. Room to move.\nGROWTH: Roll-up cuffs, adjustable waists, longer hems that can be let down.',
              keyPoint: 'Children\'s wear requires THINKING differently. The user (child) and the buyer (parent) are different people with different priorities. Good children\'s designers understand both.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'pattern-grading',
    level: 'pattern',
    order: 12,
    title: 'Pattern Grading & Sizing',
    subtitle: 'One pattern, all sizes',
    icon: '📏',
    duration: '4 hours',
    description: 'Pattern grading is the process of scaling a pattern up and down to create a full size range. Essential for production and inclusive design.',
    keyLearnings: [
      'Grading principles and grade rules',
      'Size charts and measurement standards',
      'Manual grading techniques',
      'Grading for different body areas',
      'Creating a complete size range'
    ],
    lessons: [
      {
        id: 'grade-1',
        title: 'Grading Fundamentals',
        type: 'interactive',
        duration: '30 min',
        content: {
          sections: [
            {
              title: 'What is Grading?',
              text: 'Grading is systematically increasing or decreasing a pattern at specific points to create different sizes. The pattern shape stays the same—only the dimensions change. Each grading point moves a specific amount horizontally and vertically based on grade rules.',
              interactive: 'pattern-maker',
              patternType: 'grading'
            },
            {
              title: 'Grade Rules',
              text: 'Grade rules specify how much each point moves between sizes. For example, at the bust: the side seam might move 1/2 inch outward and 1/8 inch downward per size. These rules are based on measurement differences between sizes in standard size charts.',
              keyPoint: 'Grading is mathematical and systematic. Once you set up the grade rules, you can create any size from your base pattern. This is why getting the base pattern perfect is so important.'
            }
          ]
        }
      }
    ]
  },

  // ========================
  // LEVEL 4: DESIGN THINKING
  // ========================
  {
    id: 'design-analysis',
    level: 'design',
    order: 13,
    title: 'Design Analysis & Deconstruction',
    subtitle: 'Learn to read any design',
    icon: '🔍',
    duration: '5 hours',
    description: 'The most powerful skill: looking at any garment or photo and understanding exactly how it was made. Break down any design into patterns, construction, and techniques.',
    keyLearnings: [
      'Systematic design analysis framework',
      'Identifying pattern pieces from a finished garment',
      'Reverse engineering construction techniques',
      'Understanding design decisions and their reasons',
      'Recreating designs from photographs'
    ],
    lessons: [
      {
        id: 'analysis-1',
        title: 'The DECODE Framework',
        type: 'interactive',
        duration: '35 min',
        content: {
          sections: [
            {
              title: 'How to Analyze Any Design',
              text: 'Use the DECODE framework:\nD — DETAILS: What details do you see? (Buttons, zippers, pockets, seams)\nE — EDGES: How are edges finished? (Hems, bindings, facings)\nC — CONSTRUCTION: How is it put together? (Seam types, order of assembly)\nO — OUTLINE: What is the silhouette? (Fitted, loose, A-line, etc.)\nD — DARTS & SHAPING: Where and how is the fabric shaped to the body?\nE — ENGINEERING: What internal structure exists? (Interfacing, boning, padding)',
              interactive: 'design-analyzer',
              keyPoint: 'This framework works for ANY garment, from a simple t-shirt to a couture gown. Practice it daily and you\'ll start seeing construction everywhere.'
            },
            {
              title: 'From Photo to Pattern',
              text: 'Step 1: Identify the silhouette (overall shape)\nStep 2: Identify all seam lines (these tell you the pattern pieces)\nStep 3: Determine the fabric type (this tells you about ease and drape)\nStep 4: Note all closures and hardware\nStep 5: Sketch the individual pattern pieces\nStep 6: Consider the order of construction',
              exercise: 'Choose a garment from a fashion magazine or website. Apply the DECODE framework. Sketch what you think the pattern pieces look like. This is the core skill of a professional designer.'
            }
          ]
        }
      },
      {
        id: 'analysis-2',
        title: 'Design DNA: Understanding Design Choices',
        type: 'theory',
        duration: '30 min',
        content: {
          sections: [
            {
              title: 'Every Detail is a Decision',
              text: 'Great designers don\'t add details randomly. Every button, every seam line, every fabric choice serves a purpose: functional, aesthetic, or communicative. Understanding WHY designers make choices helps you make better choices yourself.',
              keyPoint: 'When you see a design, don\'t just ask "What do I see?" Ask "Why did the designer choose THIS?" This is the shift from copying to creating.'
            },
            {
              title: 'The Balance of Design',
              text: 'Every design balances: PROPORTION (size relationships between elements), EMPHASIS (what draws the eye), RHYTHM (repetition and flow), UNITY (everything works together), BALANCE (visual weight distribution). These principles apply to fashion just like any other visual art.',
              tip: 'Hollywood costume designers use these principles deliberately. A hero\'s costume often has strong proportion and emphasis. A background character\'s costume has unity but less emphasis.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'trend-forecasting',
    level: 'design',
    order: 14,
    title: 'Trend Forecasting & Research',
    subtitle: 'See the future of fashion',
    icon: '🔮',
    duration: '4 hours',
    description: 'Learn to identify, analyze, and predict fashion trends. Understand the difference between following trends and setting them.',
    keyLearnings: [
      'How trends start, spread, and die',
      'Research methods for design inspiration',
      'Creating mood boards and concept boards',
      'Cultural influences on fashion',
      'Developing original design concepts'
    ],
    lessons: [
      {
        id: 'trend-1',
        title: 'The Trend Lifecycle',
        type: 'theory',
        duration: '25 min',
        content: {
          sections: [
            {
              title: 'How Trends Work',
              text: 'INTRODUCTION: A designer, celebrity, or subculture creates something new.\nRISE: Early adopters pick it up, media notices.\nPEAK: Maximum adoption, seen everywhere.\nDECLINE: Fashion-forward people move on, mass market still catching up.\nOBSOLESCENCE: Seen as outdated.\nREVIVAL: Years later, it comes back with a fresh twist.\nCycle time: 20-30 years for full revival.',
              keyPoint: 'Real designers don\'t follow trends—they understand them. Knowing where in the cycle a trend is helps you decide whether to embrace, ignore, or reinvent it.'
            },
            {
              title: 'Finding Inspiration',
              text: 'Great design inspiration comes from everywhere EXCEPT fashion:\n• ART: Paintings, sculptures, installations\n• ARCHITECTURE: Structures, shapes, spaces\n• NATURE: Colors, textures, patterns\n• MUSIC: Moods, subcultures, energy\n• TRAVEL: Different cultures, textiles, traditions\n• SCIENCE: Materials, patterns, structures\n• EMOTION: Personal experiences, memories, feelings',
              tip: 'Create an inspiration folder on your phone. Every time something catches your eye—a sunset color, an interesting building, a texture on a wall—photograph it. This becomes your design library.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'collection-development',
    level: 'design',
    order: 15,
    title: 'Collection Development',
    subtitle: 'Tell a story through clothing',
    icon: '📖',
    duration: '6 hours',
    description: 'A collection is more than individual garments—it\'s a cohesive story. Learn to develop concepts, create mood boards, and design collections that have narrative power.',
    keyLearnings: [
      'Collection concept development',
      'Mood board creation and curation',
      'Designing a cohesive collection (6-12 looks)',
      'Range planning and merchandising',
      'Presentation and storytelling'
    ],
    lessons: [
      {
        id: 'collection-1',
        title: 'From Concept to Collection',
        type: 'practice',
        duration: '40 min',
        content: {
          sections: [
            {
              title: 'The Big Idea',
              text: 'Every great collection starts with a concept—a big idea that ties everything together. It could be: a historical period, an emotion, a place, a social issue, a material, a shape, a story. The concept guides every decision: colors, fabrics, silhouettes, and details.',
              exercise: 'Choose a concept for your first collection. Write a one-paragraph concept statement. Then identify: 3 colors, 3 fabrics, 3 silhouettes that express this concept.'
            },
            {
              title: 'Mood Board Mastery',
              text: 'A mood board is a visual collage that captures the feeling of your collection. Include: Color swatches, Fabric samples, Inspirational images, Texture references, Key words and phrases, Silhouette sketches. The mood board is your design compass—return to it whenever you feel lost.',
              keyPoint: 'Professional designers present mood boards to their teams before any sketching begins. It ensures everyone shares the same vision. Even working alone, a mood board keeps you focused.'
            }
          ]
        }
      }
    ]
  },

  // ========================
  // LEVEL 5: MASTER CLASS
  // ========================
  {
    id: 'advanced-draping',
    level: 'master',
    order: 16,
    title: 'Advanced Draping & Couture Techniques',
    subtitle: 'The highest level of the craft',
    icon: '✨',
    duration: '8 hours',
    description: 'Master the techniques used by the world\'s top fashion houses. Couture-level draping, hand finishing, and construction techniques that create museum-worthy garments.',
    keyLearnings: [
      'Advanced draping on the dress form',
      'Bias cut mastery (Vionnet technique)',
      'Structured garment engineering (corsets, boning)',
      'Couture hand-finishing techniques',
      'Working with difficult fabrics (sheers, beaded, leather)'
    ],
    lessons: [
      {
        id: 'couture-1',
        title: 'Couture Techniques: The Art of Perfection',
        type: 'theory',
        duration: '35 min',
        content: {
          sections: [
            {
              title: 'What Makes Couture Different',
              text: 'Haute couture is the highest form of fashion craftsmanship. Every seam is perfect. Every stitch is invisible. The fabric is the finest available. The fit is customized to one specific body. Construction can take hundreds or thousands of hours.',
              keyPoint: 'Couture is not about speed or cost-efficiency—it\'s about achieving absolute perfection in every detail. This is the level Hollywood\'s biggest stars wear on the red carpet.'
            },
            {
              title: 'Couture Construction Secrets',
              text: '• HAND-PICKED ZIPPERS: Invisible, hand-stitched zippers\n• FRENCH SEAMS everywhere: No raw edges visible, even inside\n• HAND-ROLLED HEMS: Microscopic, invisible hem stitches\n• WEIGHTED HEMS: Small chain weights for perfect drape\n• INTERNAL CORSETRY: Built-in boning and structure\n• MULTIPLE FITTINGS: 3-5 fittings on the actual client\n• HAND BEADING: Each bead individually attached',
              tip: 'You don\'t need to make everything couture-level. But KNOWING these techniques means you can choose to use them when a design calls for it. That\'s what separates a good designer from a great one.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'fashion-illustration-adv',
    level: 'master',
    order: 17,
    title: 'Advanced Fashion Illustration',
    subtitle: 'Illustration as art and communication',
    icon: '🖌️',
    duration: '6 hours',
    description: 'Elevate your illustration skills to create stunning visual presentations that sell your designs and establish your artistic identity.',
    keyLearnings: [
      'Dynamic poses and movement in illustration',
      'Rendering different fabrics and textures',
      'Mixed media illustration techniques',
      'Digital illustration for fashion',
      'Developing your illustration style'
    ],
    lessons: [
      {
        id: 'illust-1',
        title: 'Dynamic Fashion Illustration',
        type: 'practice',
        duration: '40 min',
        content: {
          sections: [
            {
              title: 'Beyond the Static Pose',
              text: 'Professional fashion illustration captures movement and energy. Walking poses, turning poses, action poses bring designs to life. The key is understanding how fabric moves with the body and exaggerating it slightly for visual impact.',
              interactive: 'drawing-canvas',
              canvasMode: 'illustration'
            },
            {
              title: 'Rendering Fabric Textures',
              text: 'SILK: Smooth, reflective highlights, subtle shadows\nDENIM: Visible weave texture, stiff folds\nFUR: Direction of hair, varying lengths\nLACE: Pattern detail, transparency\nSEQUINS: Dots of light at different angles\nLEATHER: High contrast, sharp reflections\nKNIT: V-shaped stitch pattern, soft folds',
              exercise: 'Draw the same simple dress in 5 different fabrics. Focus on how the rendering changes the look and feel completely.'
            }
          ]
        }
      }
    ]
  },

  {
    id: 'portfolio',
    level: 'master',
    order: 18,
    title: 'Portfolio & Professional Development',
    subtitle: 'Launch your design career',
    icon: '💼',
    duration: '5 hours',
    description: 'Build a portfolio that showcases your skills and vision. Learn the business side of fashion and how to present yourself as a professional designer.',
    keyLearnings: [
      'Portfolio structure and presentation',
      'Curating your best work',
      'The business of fashion design',
      'Fashion marketing and branding basics',
      'Building your personal brand as a designer'
    ],
    lessons: [
      {
        id: 'portfolio-1',
        title: 'Building Your Portfolio',
        type: 'practice',
        duration: '35 min',
        content: {
          sections: [
            {
              title: 'Your Portfolio is Your Voice',
              text: 'A fashion portfolio should include: 1) Mood/concept boards, 2) Fashion illustrations, 3) Flat sketches (technical drawings), 4) Fabric swatches, 5) Pattern pieces, 6) Process photos, 7) Finished garment photos. Quality over quantity—10 stunning pages beat 50 mediocre ones.',
              keyPoint: 'Your portfolio should show PROCESS, not just results. Clients and employers want to see how you think, not just what you produce.'
            },
            {
              title: 'The Hollywood Path',
              text: 'To work at the highest level (film, red carpet, haute couture):\n• Master EVERY technique in this course\n• Develop a distinctive design voice\n• Build a portfolio showing range AND specialty\n• Assist established designers\n• Enter competitions\n• Network relentlessly\n• Never stop learning and experimenting',
              tip: 'Every Hollywood costume designer started exactly where you are now. The difference is they never stopped practicing, learning, and creating. Your journey starts with the next sketch.'
            }
          ]
        }
      }
    ]
  }
]

// Helper functions
export const getModulesByLevel = (levelId) => modules.filter(m => m.level === levelId)
export const getModuleById = (moduleId) => modules.find(m => m.id === moduleId)
export const getLessonById = (moduleId, lessonId) => {
  const module = getModuleById(moduleId)
  return module?.lessons.find(l => l.id === lessonId)
}
export const getTotalLessons = () => modules.reduce((acc, m) => acc + m.lessons.length, 0)
export const getLevelProgress = (levelId, completedLessons) => {
  const levelModules = getModulesByLevel(levelId)
  const totalLessons = levelModules.reduce((acc, m) => acc + m.lessons.length, 0)
  const completed = levelModules.reduce((acc, m) => {
    return acc + m.lessons.filter(l => completedLessons.includes(l.id)).length
  }, 0)
  return totalLessons > 0 ? (completed / totalLessons) * 100 : 0
}
