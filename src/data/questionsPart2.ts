import { AssessmentQuestion } from '../types/assessment';

export const QUESTIONS_PART_2: AssessmentQuestion[] = [
  {
    id: 21,
    type: 'short',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 12,
    indicatorLabel: 'Indicator 12 · Three tangent circles aligned inside a rectangle',
    learningObjective: 'Deduce the diameter of congruent tangent circles arranged in a row inside a rectangle and calculate circumference.',
    difficulty: 'Proficient',
    stimulusContext: 'Precision Packing Geometry',
    prompt:
      'Three identical circular discs are placed side by side in a single horizontal row inside a rectangle of length $36\\text{ cm}$. Consecutive discs are externally tangent to one another, and the two outer discs touch the left and right vertical edges of the rectangle. Using $\\pi = 3.14$, determine the circumference of one circular disc (in $\\text{cm}$).',
    narrationPrompt:
      'Question 21. Three identical circular discs are placed side by side in a single horizontal row inside a rectangle of length 36 centimetres. Consecutive discs touch each other, and the outer discs touch the vertical sides of the rectangle. Using pi equals 3.14, determine the circumference of one circular disc in centimetres.',
    diagram: {
      kind: 'three-circles-rect',
      caption: 'Figure 21: Three congruent tangent circles spanning a rectangle of length 36 cm.',
    },
    shortValidation: {
      expectedDisplay: '37.68 cm',
      acceptedNumericValues: [37.68],
      tolerance: 0.05,
      acceptedUnits: ['cm'],
      unitDisplay: 'cm',
      formatHint: 'Enter a decimal number in cm (e.g., 37.68).',
    },
    discussion: {
      correctAnswer: '$37.68\\text{ cm}$',
      theoreticalFoundation:
        'When three congruent circles of diameter $d$ are aligned edge-to-edge along a straight line segment inside a rectangle without overlap or gaps, the total span equals the sum of their three diameters: $3d = 36\\text{ cm}$.',
      keyConceptReminder:
        'Once diameter $d$ is found, apply $C = \\pi d$ directly without needing to divide by $2$ first.',
      formulaHighlights: ['3d = L_{\\text{rectangle}}', 'C = \\pi d'],
      systematicSolution: [
        'Because the three identical circles touch sequentially from the left edge to the right edge of the $36\\text{ cm}$ rectangle, $3d = 36\\text{ cm}$.',
        'Solve for the diameter of one circle: $d = \\dfrac{36}{3} = 12\\text{ cm}$.',
        'Apply the circumference formula with $\\pi = 3.14$: $C = 3.14 \\times 12$.',
        'Multiply carefully: $C = 37.68\\text{ cm}$.',
      ],
      finalConclusion: 'The circumference of one circle is $37.68\\text{ cm}$.',
      narrationScript:
        'For Question 21, the correct answer is 37.68 centimetres. Because three identical circles sit side by side spanning 36 centimetres, three diameters equal 36, so one diameter is 12 centimetres. Multiplying pi equals 3.14 by 12 gives a circumference of 37.68 centimetres.',
    },
  },
  {
    id: 22,
    type: 'short',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 14,
    indicatorLabel: 'Indicator 14 · Remaining area after removing a smaller semicircle',
    learningObjective: 'Compute the net area of a composite semicircular region by subtracting the area of a removed semicircle.',
    difficulty: 'Proficient',
    stimulusContext: 'Metal Sheet Fabrication',
    prompt:
      'A semicircular metal plate has a radius of $7\\text{ cm}$. A smaller semicircle with a radius of $3.5\\text{ cm}$ is cut out and removed from inside it along the straight edge. Using $\\pi = \\dfrac{22}{7}$, determine the remaining area of the plate (in $\\text{cm}^2$).',
    narrationPrompt:
      'Question 22. A semicircular metal plate has a radius of 7 centimetres. A smaller semicircle with a radius of 3.5 centimetres is cut out and removed from it. Using pi equals 22 over 7, determine the remaining area of the plate in square centimetres.',
    diagram: {
      kind: 'semicircle-cutout',
      caption: 'Figure 22: Large semicircle (R = 7 cm) with smaller semicircle (r = 3.5 cm) removed.',
    },
    shortValidation: {
      expectedDisplay: '57.75 cm² (or 231/4 cm²)',
      acceptedNumericValues: [57.75],
      tolerance: 0.05,
      acceptedExpressions: ['231/4', '57.75', '57 3/4'],
      acceptedUnits: ['cm^2', 'cm2', 'cm²'],
      unitDisplay: 'cm²',
      formatHint: 'Enter a decimal or fraction in cm² (e.g., 57.75 or 231/4).',
    },
    discussion: {
      correctAnswer: '$57.75\\text{ cm}^2$ (equivalent to $\\dfrac{231}{4}\\text{ cm}^2$)',
      theoreticalFoundation:
        'Removing a geometric region corresponds to subtracting its area from the original shape’s area. Factoring out $\\frac{1}{2}\\pi$ simplifies computation: $A_{\\text{rem}} = \\frac{1}{2}\\pi(R^2 - r^2)$.',
      keyConceptReminder:
        'Note that $3.5 = \\frac{7}{2}$, so the smaller semicircle has $\\frac{1}{4}$ the area of the larger semicircle, leaving $\\frac{3}{4}$ of the larger semicircle’s area.',
      formulaHighlights: ['A_{\\text{remaining}} = \\frac{1}{2}\\pi R^2 - \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi(R^2 - r^2)'],
      systematicSolution: [
        'Compute the area of the original semicircle ($R = 7\\text{ cm}$): $A_1 = \\dfrac{1}{2} \\times \\dfrac{22}{7} \\times 7^2 = 11 \\times 7 = 77\\text{ cm}^2$.',
        'Compute the area of the removed semicircle ($r = 3.5\\text{ cm} = \\frac{7}{2}\\text{ cm}$): $A_2 = \\dfrac{1}{2} \\times \\dfrac{22}{7} \\times \\left(\\dfrac{7}{2}\\right)^2 = \\dfrac{11}{7} \\times \\dfrac{49}{4} = \\dfrac{77}{4} = 19.25\\text{ cm}^2$.',
        'Subtract the removed area from the original area: $A_{\\text{rem}} = 77 - 19.25 = 57.75\\text{ cm}^2$.',
      ],
      finalConclusion: 'The remaining area is $57.75\\text{ cm}^2$ (or $\\dfrac{231}{4}\\text{ cm}^2$).',
      narrationScript:
        'For Question 22, the correct answer is 57.75 square centimetres, or 231 over 4. The original semicircle with radius 7 has area one-half times 22 over 7 times 49, which is 77 square centimetres. The removed semicircle has half the radius, so its area is one-fourth of 77, which is 19.25 square centimetres. Subtracting 19.25 from 77 leaves 57.75 square centimetres.',
    },
  },
  {
    id: 23,
    type: 'short',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 18,
    indicatorLabel: 'Indicator 18 · Finding cylinder height from volume and radius',
    learningObjective: 'Reverse the cylinder volume formula to solve for the perpendicular height.',
    difficulty: 'Standard',
    stimulusContext: 'Industrial Canister Sizing',
    prompt:
      'A cylindrical container has a volume of $1,570\\text{ cm}^3$ and a base radius of $5\\text{ cm}$. Using $\\pi = 3.14$, determine the height of the cylinder (in $\\text{cm}$).',
    narrationPrompt:
      'Question 23. A cylindrical container has a volume of 1,570 cubic centimetres and a base radius of 5 centimetres. Using pi equals 3.14, determine the height of the cylinder in centimetres.',
    diagram: {
      kind: 'cylinder-reverse-height',
      caption: 'Figure 23: Cylinder of volume 1,570 cm³ and radius 5 cm.',
    },
    shortValidation: {
      expectedDisplay: '20 cm',
      acceptedNumericValues: [20],
      tolerance: 0.05,
      acceptedUnits: ['cm'],
      unitDisplay: 'cm',
      formatHint: 'Enter a whole number in cm (e.g., 20).',
    },
    discussion: {
      correctAnswer: '$20\\text{ cm}$',
      theoreticalFoundation:
        'Since $V = \\pi r^2 h$, the height of a cylinder equals its volume divided by its circular base area ($\\pi r^2$).',
      keyConceptReminder:
        'Square the radius first ($5^2 = 25$), multiply by $\\pi = 3.14$ to get $78.5\\text{ cm}^2$, then divide $1,570$ by $78.5$.',
      formulaHighlights: ['V = \\pi r^2 h', 'h = \\frac{V}{\\pi r^2}'],
      systematicSolution: [
        'Given $V = 1,570\\text{ cm}^3$, $r = 5\\text{ cm}$, and $\\pi = 3.14$.',
        'Calculate the circular base area: $A_{\\text{base}} = 3.14 \\times 5^2 = 3.14 \\times 25 = 78.5\\text{ cm}^2$.',
        'Divide the volume by the base area: $h = \\dfrac{1,570}{78.5} = 20\\text{ cm}$.',
      ],
      finalConclusion: 'The height of the cylindrical container is $20\\text{ cm}$.',
      narrationScript:
        'For Question 23, the correct answer is 20 centimetres. Dividing volume by base area gives the height. The base area is 3.14 times 5 squared, which is 78.5 square centimetres. Dividing 1,570 by 78.5 gives a height of 20 centimetres.',
    },
  },
  {
    id: 24,
    type: 'short',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 19,
    indicatorLabel: 'Indicator 19 · Volume of a right circular cone',
    learningObjective: 'Calculate the volume of a cone given its base radius and perpendicular height.',
    difficulty: 'Standard',
    stimulusContext: 'Conical Funnel Capacity',
    prompt:
      'A right circular cone has a base radius of $7\\text{ cm}$ and a perpendicular height of $12\\text{ cm}$. Using $\\pi = \\dfrac{22}{7}$, calculate its volume (in $\\text{cm}^3$).',
    narrationPrompt:
      'Question 24. A right circular cone has a base radius of 7 centimetres and a perpendicular height of 12 centimetres. Using pi equals 22 over 7, calculate its volume in cubic centimetres.',
    diagram: {
      kind: 'cone-basic',
      caption: 'Figure 24: Cone with radius r = 7 cm and perpendicular height h = 12 cm.',
    },
    shortValidation: {
      expectedDisplay: '616 cm³',
      acceptedNumericValues: [616],
      tolerance: 0.1,
      acceptedUnits: ['cm^3', 'cm3', 'cm³'],
      unitDisplay: 'cm³',
      formatHint: 'Enter a whole number in cm³ (e.g., 616).',
    },
    discussion: {
      correctAnswer: '$616\\text{ cm}^3$',
      theoreticalFoundation:
        'The volume of any cone is one-third the product of its circular base area ($\\pi r^2$) and its perpendicular height ($h$).',
      keyConceptReminder:
        'Cancel $7$ in the denominator with one factor of $7$, and cancel $3$ in the denominator with $12$ ($12 \\div 3 = 4$) to avoid large arithmetic.',
      formulaHighlights: ['V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h'],
      systematicSolution: [
        'Identify $r = 7\\text{ cm}$, $h = 12\\text{ cm}$, and $\\pi = \\dfrac{22}{7}$.',
        'Substitute into $V = \\dfrac{1}{3}\\pi r^2 h$: $V = \\dfrac{1}{3} \\times \\dfrac{22}{7} \\times 7 \\times 7 \\times 12$.',
        'Cancel $\\dfrac{7}{7} = 1$ and $\\dfrac{12}{3} = 4$: $V = 22 \\times 7 \\times 4$.',
        'Multiply: $V = 154 \\times 4 = 616\\text{ cm}^3$.',
      ],
      finalConclusion: 'The volume of the cone is $616\\text{ cm}^3$.',
      narrationScript:
        'For Question 24, the correct answer is 616 cubic centimetres. Using V equals one-third pi r squared h with r equals 7 and h equals 12, the base area is 154 square centimetres. Multiplying 154 by one-third of 12, which is 4, gives 616 cubic centimetres.',
    },
  },
  {
    id: 25,
    type: 'short',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 21,
    indicatorLabel: 'Indicator 21 · Volume of a sphere given its diameter',
    learningObjective: 'Convert a sphere’s diameter to radius and compute its volume using V = 4/3 π r³.',
    difficulty: 'Proficient',
    stimulusContext: 'Spherical Buoyancy Engineering',
    prompt:
      'A solid sphere has a diameter of $12\\text{ cm}$. Using $\\pi = 3.14$, determine the volume of the sphere (in $\\text{cm}^3$).',
    narrationPrompt:
      'Question 25. A solid sphere has a diameter of 12 centimetres. Using pi equals 3.14, determine the volume of the sphere in cubic centimetres.',
    diagram: {
      kind: 'sphere-diameter',
      caption: 'Figure 25: Sphere with diameter d = 12 cm.',
    },
    shortValidation: {
      expectedDisplay: '904.32 cm³',
      acceptedNumericValues: [904.32],
      tolerance: 0.1,
      acceptedUnits: ['cm^3', 'cm3', 'cm³'],
      unitDisplay: 'cm³',
      formatHint: 'Enter a decimal number in cm³ (e.g., 904.32).',
    },
    discussion: {
      correctAnswer: '$904.32\\text{ cm}^3$',
      theoreticalFoundation:
        'The volume of a sphere of radius $r$ is $V = \\frac{4}{3}\\pi r^3$. Because diameter $d = 2r$, you must halve the diameter to obtain $r = 6\\text{ cm}$ before cubing.',
      keyConceptReminder:
        'Notice that using $d = 12$ instead of $r = 6$ inflates the volume by $2^3 = 8$ times!',
      formulaHighlights: ['r = \\frac{d}{2}', 'V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3'],
      systematicSolution: [
        'Find the radius from diameter $d = 12\\text{ cm}$: $r = \\dfrac{12}{2} = 6\\text{ cm}$.',
        'Substitute $r = 6$ and $\\pi = 3.14$ into $V = \\dfrac{4}{3}\\pi r^3$: $V = \\dfrac{4}{3} \\times 3.14 \\times 6^3$.',
        'Evaluate $6^3 = 216$ and divide by $3$: $\\dfrac{216}{3} = 72$.',
        'Multiply: $V = 4 \\times 72 \\times 3.14 = 288 \\times 3.14 = 904.32\\text{ cm}^3$.',
      ],
      finalConclusion: 'The volume of the sphere is $904.32\\text{ cm}^3$.',
      narrationScript:
        'For Question 25, the correct answer is 904.32 cubic centimetres. First halve the 12-centimetre diameter to obtain a radius of 6 centimetres. Using four-thirds pi r cubed, 6 cubed is 216, and four-thirds of 216 is 288. Multiplying 288 by 3.14 equals 904.32 cubic centimetres.',
    },
  },
  {
    id: 26,
    type: 'short',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 23,
    indicatorLabel: 'Indicator 23 · Total surface area of a rectangular prism',
    learningObjective: 'Calculate the total surface area of a cuboid across all three pairs of opposite rectangular faces.',
    difficulty: 'Standard',
    stimulusContext: 'Shipping Carton Wrapping',
    prompt:
      'A closed rectangular prism (cuboid) has dimensions of length $10\\text{ cm}$, width $6\\text{ cm}$, and height $4\\text{ cm}$. Calculate its total surface area (in $\\text{cm}^2$).',
    narrationPrompt:
      'Question 26. A closed rectangular prism has dimensions of length 10 centimetres, width 6 centimetres, and height 4 centimetres. Calculate its total surface area in square centimetres.',
    diagram: {
      kind: 'rect-prism',
      caption: 'Figure 26: Rectangular prism measuring 10 cm × 6 cm × 4 cm.',
    },
    shortValidation: {
      expectedDisplay: '248 cm²',
      acceptedNumericValues: [248],
      tolerance: 0.05,
      acceptedUnits: ['cm^2', 'cm2', 'cm²'],
      unitDisplay: 'cm²',
      formatHint: 'Enter a whole number in cm² (e.g., 248).',
    },
    discussion: {
      correctAnswer: '$248\\text{ cm}^2$',
      theoreticalFoundation:
        'A closed rectangular prism consists of 6 rectangular faces arranged in 3 congruent opposite pairs: top/bottom ($lw$), front/back ($lh$), and left/right ($wh$).',
      keyConceptReminder:
        'Do not multiply $l \\times w \\times h$ ($240\\text{ cm}^3$ is volume, not surface area!).',
      formulaHighlights: ['SA = 2(lw + lh + wh)'],
      systematicSolution: [
        'Identify $l = 10\\text{ cm}$, $w = 6\\text{ cm}$, and $h = 4\\text{ cm}$.',
        'Compute each unique face area: $lw = 10 \\times 6 = 60\\text{ cm}^2$, $lh = 10 \\times 4 = 40\\text{ cm}^2$, and $wh = 6 \\times 4 = 24\\text{ cm}^2$.',
        'Sum the three areas: $60 + 40 + 24 = 124\\text{ cm}^2$.',
        'Double the sum for all 6 faces: $SA = 2 \\times 124 = 248\\text{ cm}^2$.',
      ],
      finalConclusion: 'The total surface area of the rectangular prism is $248\\text{ cm}^2$.',
      narrationScript:
        'For Question 26, the correct answer is 248 square centimetres. A rectangular prism has three pairs of opposite faces. The pairwise products are 10 times 6 equals 60, 10 times 4 equals 40, and 6 times 4 equals 24. Their sum is 124, and doubling gives a total surface area of 248 square centimetres.',
    },
  },
  {
    id: 27,
    type: 'short',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 24,
    indicatorLabel: 'Indicator 24 · Total surface area of a triangular prism',
    learningObjective: 'Sum the areas of two congruent triangular bases and three rectangular lateral faces to find total surface area.',
    difficulty: 'Proficient',
    stimulusContext: 'Structural Wedge Fabrication',
    prompt:
      'A closed triangular prism has a right-angled triangular base with sides $6\\text{ cm}$, $8\\text{ cm}$, and $10\\text{ cm}$ (where the base of the triangle is $6\\text{ cm}$ and its perpendicular height is $8\\text{ cm}$). The length of the prism is $10\\text{ cm}$. Determine the total surface area of the prism (in $\\text{cm}^2$).',
    narrationPrompt:
      'Question 27. A closed triangular prism has a triangular base with sides 6 centimetres, 8 centimetres, and 10 centimetres, where the base of the triangle is 6 centimetres and its height is 8 centimetres. The prism length is 10 centimetres. Determine the total surface area of the prism in square centimetres.',
    diagram: {
      kind: 'triangular-prism',
      caption: 'Figure 27: Right triangular prism with base edges 6 cm, 8 cm, 10 cm and prism length 10 cm.',
    },
    shortValidation: {
      expectedDisplay: '288 cm²',
      acceptedNumericValues: [288],
      tolerance: 0.05,
      acceptedUnits: ['cm^2', 'cm2', 'cm²'],
      unitDisplay: 'cm²',
      formatHint: 'Enter a whole number in cm² (e.g., 288).',
    },
    discussion: {
      correctAnswer: '$288\\text{ cm}^2$',
      theoreticalFoundation:
        'Notice that $6^2 + 8^2 = 36 + 64 = 100 = 10^2$, confirming the triangular base is right-angled with perpendicular legs $6\\text{ cm}$ and $8\\text{ cm}$. Total surface area equals the area of the two congruent triangular bases plus the lateral area (perimeter of base $\\times$ prism length).',
      keyConceptReminder:
        'A prism has 2 bases; remember NOT to divide by $2$ only once and forget the second triangular end, and use all three side lengths ($6 + 8 + 10$) for the lateral faces.',
      formulaHighlights: ['SA = 2A_{\\text{base}} + P_{\\text{base}} \\cdot L', 'A_{\\text{triangle}} = \\frac{1}{2} b h'],
      systematicSolution: [
        'Calculate the area of one triangular base: $A_{\\text{base}} = \\dfrac{1}{2} \\times 6 \\times 8 = 24\\text{ cm}^2$.',
        'Total area of the two triangular bases: $2 \\times 24 = 48\\text{ cm}^2$.',
        'Calculate the perimeter of the triangular base: $P_{\\text{base}} = 6 + 8 + 10 = 24\\text{ cm}$.',
        'Calculate the lateral surface area of the three rectangular faces: $A_{\\text{lateral}} = 24 \\times 10 = 240\\text{ cm}^2$.',
        'Add both parts: $SA = 48 + 240 = 288\\text{ cm}^2$.',
      ],
      finalConclusion: 'The total surface area of the triangular prism is $288\\text{ cm}^2$.',
      narrationScript:
        'For Question 27, the correct answer is 288 square centimetres. Each triangular base has area one-half times 6 times 8, which is 24 square centimetres, so both bases together equal 48 square centimetres. The base perimeter is 6 plus 8 plus 10, which is 24 centimetres. Multiplying 24 by the prism length of 10 gives 240 square centimetres for the lateral faces. Adding 48 and 240 gives 288 square centimetres.',
    },
  },
  {
    id: 28,
    type: 'short',
    points: 2,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 25,
    indicatorLabel: 'Indicator 25 · Half-capacity volume of a cylindrical water tank',
    learningObjective: 'Determine partial liquid volume inside a vertical cylindrical tank.',
    difficulty: 'Standard',
    stimulusContext: 'Reservoir Fill Measurement',
    prompt:
      'A cylindrical water tank has a base radius of $7\\text{ cm}$ and a total height of $20\\text{ cm}$. Water is poured into the tank until it reaches exactly half of its maximum capacity. Using $\\pi = \\dfrac{22}{7}$, how many cubic centimetres of water are inside the tank?',
    narrationPrompt:
      'Question 28. A cylindrical water tank has a base radius of 7 centimetres and a height of 20 centimetres. Water is poured into it until it reaches half of its capacity. Using pi equals 22 over 7, how many cubic centimetres of water are inside the tank?',
    diagram: {
      kind: 'cylinder-half-filled',
      caption: 'Figure 28: Cylinder (r = 7 cm, h = 20 cm) filled to 50% capacity.',
    },
    shortValidation: {
      expectedDisplay: '1,540 cm³',
      acceptedNumericValues: [1540],
      tolerance: 0.1,
      acceptedUnits: ['cm^3', 'cm3', 'cm³'],
      unitDisplay: 'cm³',
      formatHint: 'Enter a whole number in cm³ (e.g., 1540).',
    },
    discussion: {
      correctAnswer: '$1,540\\text{ cm}^3$',
      theoreticalFoundation:
        'Because a vertical cylinder has a uniform circular cross-section, filling it to half its capacity means the water occupies half the total volume (equivalently, a water column of height $h_{\\text{water}} = \\frac{20}{2} = 10\\text{ cm}$).',
      keyConceptReminder:
        'You can either compute $\\frac{1}{2}(\\pi r^2 h)$ or directly use $h_{\\text{water}} = 10\\text{ cm}$ in $\\pi r^2 h_{\\text{water}}$.',
      formulaHighlights: ['V_{\\text{water}} = \\frac{1}{2}\\pi r^2 h'],
      systematicSolution: [
        'Compute the full volume of the cylinder: $V_{\\text{full}} = \\dfrac{22}{7} \\times 7^2 \\times 20 = 154 \\times 20 = 3,080\\text{ cm}^3$.',
        'Take half of the full capacity: $V_{\\text{water}} = \\dfrac{1}{2} \\times 3,080 = 1,540\\text{ cm}^3$.',
      ],
      finalConclusion: 'There are $1,540\\text{ cm}^3$ of water inside the tank.',
      narrationScript:
        'For Question 28, the correct answer is 1,540 cubic centimetres. The full cylinder volume is 22 over 7 times 7 squared times 20, which equals 3,080 cubic centimetres. Half of 3,080 is 1,540 cubic centimetres.',
    },
  },
  {
    id: 29,
    type: 'short',
    points: 2,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 27,
    indicatorLabel: 'Indicator 27 · Finding height of a rectangular prism from volume',
    learningObjective: 'Perform reverse volume calculation to find the missing height of a rectangular prism.',
    difficulty: 'Standard',
    stimulusContext: 'Modular Block Manufacturing',
    prompt:
      'A rectangular prism has a volume of $480\\text{ cm}^3$. Its length is $12\\text{ cm}$ and its width is $8\\text{ cm}$. Determine the height of the prism (in $\\text{cm}$).',
    narrationPrompt:
      'Question 29. A rectangular prism has a volume of 480 cubic centimetres. Its length is 12 centimetres and its width is 8 centimetres. Determine the height of the prism in centimetres.',
    diagram: {
      kind: 'rect-prism-reverse',
      caption: 'Figure 29: Rectangular prism with length 12 cm, width 8 cm, and volume 480 cm³.',
    },
    shortValidation: {
      expectedDisplay: '5 cm',
      acceptedNumericValues: [5],
      tolerance: 0.01,
      acceptedUnits: ['cm'],
      unitDisplay: 'cm',
      formatHint: 'Enter a whole number in cm (e.g., 5).',
    },
    discussion: {
      correctAnswer: '$5\\text{ cm}$',
      theoreticalFoundation:
        'Volume of a rectangular prism equals base area multiplied by height ($V = l \\cdot w \\cdot h$). Dividing volume by the product $l \\cdot w$ isolates height $h$.',
      keyConceptReminder:
        'Always verify your result by multiplying back: $12 \\times 8 \\times 5 = 480\\text{ cm}^3$.',
      formulaHighlights: ['h = \\frac{V}{l \\cdot w}'],
      systematicSolution: [
        'Calculate the rectangular base area: $A_{\\text{base}} = 12 \\times 8 = 96\\text{ cm}^2$.',
        'Divide the volume by the base area: $h = \\dfrac{480}{96} = 5\\text{ cm}$.',
      ],
      finalConclusion: 'The height of the rectangular prism is $5\\text{ cm}$.',
      narrationScript:
        'For Question 29, the correct answer is 5 centimetres. Multiplying the length 12 by width 8 gives a base area of 96 square centimetres. Dividing the volume 480 by 96 gives a height of 5 centimetres.',
    },
  },
  {
    id: 30,
    type: 'short',
    points: 2,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 28,
    indicatorLabel: 'Indicator 28 · Finding cone height from volume and radius',
    learningObjective: 'Rearrange the cone volume formula to solve for height when volume and radius are given.',
    difficulty: 'Proficient',
    stimulusContext: 'Reverse Solid Modeling',
    prompt:
      'A right circular cone has a volume of $308\\text{ cm}^3$ and a base radius of $7\\text{ cm}$. Using $\\pi = \\dfrac{22}{7}$, determine the perpendicular height of the cone (in $\\text{cm}$).',
    narrationPrompt:
      'Question 30. A right circular cone has a volume of 308 cubic centimetres and a base radius of 7 centimetres. Using pi equals 22 over 7, determine the perpendicular height of the cone in centimetres.',
    diagram: {
      kind: 'cone-reverse-height',
      caption: 'Figure 30: Cone with radius 7 cm and total volume 308 cm³.',
    },
    shortValidation: {
      expectedDisplay: '6 cm',
      acceptedNumericValues: [6],
      tolerance: 0.05,
      acceptedUnits: ['cm'],
      unitDisplay: 'cm',
      formatHint: 'Enter a whole number in cm (e.g., 6).',
    },
    discussion: {
      correctAnswer: '$6\\text{ cm}$',
      theoreticalFoundation:
        'Because $V = \\frac{1}{3}\\pi r^2 h$, solving for $h$ requires multiplying the cone’s volume by $3$ before dividing by the circular base area $\\pi r^2$.',
      keyConceptReminder:
        'Students frequently forget the factor of $3$ and obtain $2\\text{ cm}$ (which would be the height of a cylinder, not a cone!).',
      formulaHighlights: ['h = \\frac{3V}{\\pi r^2}'],
      systematicSolution: [
        'Compute the base area of the cone: $\\pi r^2 = \\dfrac{22}{7} \\times 7^2 = 154\\text{ cm}^2$.',
        'Substitute into $V = \\dfrac{1}{3}\\pi r^2 h$: $308 = \\dfrac{1}{3} \\times 154 \\times h$.',
        'Multiply both sides by $3$: $924 = 154h$.',
        'Divide by $154$: $h = \\dfrac{924}{154} = 6\\text{ cm}$.',
      ],
      finalConclusion: 'The height of the cone is $6\\text{ cm}$.',
      narrationScript:
        'For Question 30, the correct answer is 6 centimetres. Multiply the cone volume 308 by 3 to get 924, then divide by the base area 154 square centimetres. 924 divided by 154 equals 6 centimetres.',
    },
  },
  {
    id: 31,
    type: 'short',
    points: 2,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 31,
    indicatorLabel: 'Indicator 31 · Difference in volume between a cylinder and a cone',
    learningObjective: 'Compare and subtract the volumes of a cylinder and a cone having equal radii and different heights.',
    difficulty: 'Proficient',
    stimulusContext: 'Dual-Vessel Capacity Comparison',
    prompt:
      'A cylindrical container and a conical container have the same base radius of $7\\text{ cm}$. The cylinder is $18\\text{ cm}$ tall, whereas the cone is $9\\text{ cm}$ tall. Using $\\pi = \\dfrac{22}{7}$, determine the difference between their volumes (in $\\text{cm}^3$).',
    narrationPrompt:
      'Question 31. A cylindrical container and a conical container have the same base radius of 7 centimetres. The cylinder is 18 centimetres tall, whereas the cone is 9 centimetres tall. Using pi equals 22 over 7, determine the difference between their volumes in cubic centimetres.',
    diagram: {
      kind: 'cylinder-vs-cone',
      caption: 'Figure 31: Cylinder (r = 7 cm, h = 18 cm) and cone (r = 7 cm, h = 9 cm).',
    },
    shortValidation: {
      expectedDisplay: '2,310 cm³',
      acceptedNumericValues: [2310],
      tolerance: 0.1,
      acceptedUnits: ['cm^3', 'cm3', 'cm³'],
      unitDisplay: 'cm³',
      formatHint: 'Enter a whole number in cm³ (e.g., 2310).',
    },
    discussion: {
      correctAnswer: '$2,310\\text{ cm}^3$',
      theoreticalFoundation:
        'Since both solids share the same base area $B = \\pi r^2 = 154\\text{ cm}^2$, we can compute each volume individually or factor out $B$: $\\Delta V = B\\left(h_{\\text{cyl}} - \\frac{1}{3}h_{\\text{cone}}\\right)$.',
      keyConceptReminder:
        'Notice how $h_{\\text{cyl}} - \\frac{1}{3}h_{\\text{cone}} = 18 - 3 = 15\\text{ cm}$, and $154 \\times 15 = 2,310\\text{ cm}^3$.',
      formulaHighlights: ['V_{\\text{cyl}} = \\pi r^2 h_1', 'V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h_2', '\\Delta V = V_{\\text{cyl}} - V_{\\text{cone}}'],
      systematicSolution: [
        'Calculate the common circular base area: $B = \\dfrac{22}{7} \\times 7^2 = 154\\text{ cm}^2$.',
        'Compute the cylinder’s volume: $V_{\\text{cyl}} = 154 \\times 18 = 2,772\\text{ cm}^3$.',
        'Compute the cone’s volume: $V_{\\text{cone}} = \\dfrac{1}{3} \\times 154 \\times 9 = 154 \\times 3 = 462\\text{ cm}^3$.',
        'Subtract to find the difference: $2,772 - 462 = 2,310\\text{ cm}^3$.',
      ],
      finalConclusion: 'The difference between their volumes is $2,310\\text{ cm}^3$.',
      narrationScript:
        'For Question 31, the correct answer is 2,310 cubic centimetres. Both solids have a base area of 154 square centimetres. The cylinder volume is 154 times 18, which is 2,772 cubic centimetres. The cone volume is one-third times 154 times 9, which is 462 cubic centimetres. Subtracting 462 from 2,772 gives 2,310 cubic centimetres.',
    },
  },
  {
    id: 32,
    type: 'short',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 21,
    indicatorLabel: 'Additional Variation · Reverse calculation of sphere diameter from volume',
    learningObjective: 'Invert the sphere volume formula using cube roots to determine diameter.',
    difficulty: 'Advanced',
    stimulusContext: 'Metallurgical Sphere Inspection',
    prompt:
      'A solid spherical metal ball has a volume of $38,808\\text{ cm}^3$. Using $\\pi = \\dfrac{22}{7}$, determine the diameter of the metal ball (in $\\text{cm}$).',
    narrationPrompt:
      'Question 32. A solid spherical metal ball has a volume of 38,808 cubic centimetres. Using pi equals 22 over 7, determine the diameter of the metal ball in centimetres.',
    diagram: {
      kind: 'sphere-reverse',
      caption: 'Figure 32: Solid sphere with volume 38,808 cm³ and unknown diameter d.',
    },
    shortValidation: {
      expectedDisplay: '42 cm',
      acceptedNumericValues: [42],
      tolerance: 0.05,
      acceptedUnits: ['cm'],
      unitDisplay: 'cm',
      formatHint: 'Enter a whole number in cm (e.g., 42).',
    },
    discussion: {
      correctAnswer: '$42\\text{ cm}$',
      theoreticalFoundation:
        'To recover the radius from $V = \\frac{4}{3}\\pi r^3$, multiply $V$ by $\\frac{3}{4\\pi}$ to isolate $r^3$, take the cube root to find $r$, and then double $r$ to report the diameter.',
      keyConceptReminder:
        'Read carefully whether the prompt asks for radius ($21\\text{ cm}$) or diameter ($42\\text{ cm}$).',
      formulaHighlights: ['r^3 = \\frac{3V}{4\\pi}', 'd = 2r'],
      systematicSolution: [
        'Substitute $V = 38,808$ and $\\pi = \\dfrac{22}{7}$ into $V = \\dfrac{4}{3}\\pi r^3$: $38,808 = \\dfrac{4}{3} \\times \\dfrac{22}{7} \\times r^3 = \\dfrac{88}{21}r^3$.',
        'Solve for $r^3$: $r^3 = 38,808 \\times \\dfrac{21}{88}$.',
        'Divide $38,808 \\div 88 = 441$, giving $r^3 = 441 \\times 21 = 21^2 \\times 21 = 21^3$.',
        'Take the cube root: $r = 21\\text{ cm}$.',
        'Double the radius for the diameter: $d = 2 \\times 21 = 42\\text{ cm}$.',
      ],
      finalConclusion: 'The diameter of the spherical metal ball is $42\\text{ cm}$.',
      narrationScript:
        'For Question 32, the correct answer is 42 centimetres. Setting four-thirds times 22 over 7 times r cubed equal to 38,808 gives 88 over 21 times r cubed equals 38,808. Multiplying by 21 over 88 gives r cubed equals 441 times 21, which is 21 cubed, so the radius is 21 centimetres. Doubling gives a diameter of 42 centimetres.',
    },
  },
  {
    id: 33,
    type: 'short',
    points: 2,
    topic: 'Pythagorean Theorem',
    indicatorNumber: 2,
    indicatorLabel: 'Additional Variation · Dynamic ladder displacement analysis',
    learningObjective: 'Apply the Pythagorean Theorem across two states to measure vertical displacement when a ladder slides.',
    difficulty: 'Advanced',
    stimulusContext: 'Safety Engineering Kinematics',
    prompt:
      'A $15\\text{ m}$ ladder leans against a vertical wall with its foot resting $9\\text{ m}$ from the wall. If the foot of the ladder slides $3\\text{ m}$ farther away from the wall along level ground, by how many metres does the top of the ladder drop down the wall?',
    narrationPrompt:
      'Question 33. A 15-metre ladder leans against a vertical wall with its foot resting 9 metres from the wall. If the foot of the ladder slides 3 metres farther away from the wall along level ground, by how many metres does the top of the ladder drop down the wall?',
    diagram: {
      kind: 'ladder-slide',
      caption: 'Figure 33: 15 m ladder before and after sliding 3 m farther from the wall.',
    },
    shortValidation: {
      expectedDisplay: '3 m',
      acceptedNumericValues: [3],
      tolerance: 0.01,
      acceptedUnits: ['m'],
      unitDisplay: 'm',
      formatHint: 'Enter a whole number in metres (e.g., 3).',
    },
    discussion: {
      correctAnswer: '$3\\text{ m}$',
      theoreticalFoundation:
        'A rigid ladder retains its fixed hypotenuse length ($15\\text{ m}$) while sliding. Solving the right-triangle height before and after the horizontal shift reveals that vertical drop does not equal horizontal slip in general—here it happens to be $3\\text{ m}$ because $(9, 12, 15)$ switches symmetrically to $(12, 9, 15)$.',
      keyConceptReminder:
        'Compute both initial height $h_1$ and final height $h_2$ separately rather than assuming $\\Delta h = \\Delta x$.',
      formulaHighlights: ['h_1 = \\sqrt{L^2 - x_1^2}', 'h_2 = \\sqrt{L^2 - x_2^2}', '\\Delta h = h_1 - h_2'],
      systematicSolution: [
        'Find the initial height when $x_1 = 9\\text{ m}$: $h_1 = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\text{ m}$.',
        'Find the new horizontal distance after sliding $3\\text{ m}$ farther: $x_2 = 9 + 3 = 12\\text{ m}$.',
        'Find the new height when $x_2 = 12\\text{ m}$: $h_2 = \\sqrt{15^2 - 12^2} = \\sqrt{225 - 144} = \\sqrt{81} = 9\\text{ m}$.',
        'Compute the vertical drop: $\\Delta h = h_1 - h_2 = 12 - 9 = 3\\text{ m}$.',
      ],
      finalConclusion: 'The top of the ladder drops down the wall by $3\\text{ m}$.',
      narrationScript:
        'For Question 33, the correct answer is 3 metres. Initially, the height is the square root of 15 squared minus 9 squared, which is 12 metres. After sliding 3 metres to a base distance of 12 metres, the new height is the square root of 15 squared minus 12 squared, which is 9 metres. Therefore, the top drops by 12 minus 9, or 3 metres.',
    },
  },
  {
    id: 34,
    type: 'short',
    points: 2,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 17,
    indicatorLabel: 'Additional Variation · Volume conservation across cylinder and rectangular tank',
    learningObjective: 'Equate liquid volumes between a cylinder and a rectangular prism to find the resulting water depth.',
    difficulty: 'Advanced',
    stimulusContext: 'Fluid Transfer Conservation',
    prompt:
      'A cylindrical bucket with a radius of $7\\text{ cm}$ and a height of $18\\text{ cm}$ is completely filled with water. All of this water is poured into an empty rectangular tank whose base measures $22\\text{ cm}$ by $14\\text{ cm}$ and whose total height is $15\\text{ cm}$. Using $\\pi = \\dfrac{22}{7}$, what is the depth of the water inside the rectangular tank (in $\\text{cm}$)?',
    narrationPrompt:
      'Question 34. A cylindrical bucket with radius 7 centimetres and height 18 centimetres is completely filled with water. All of this water is poured into an empty rectangular tank whose base measures 22 centimetres by 14 centimetres and height 15 centimetres. Using pi equals 22 over 7, what is the depth of the water inside the rectangular tank in centimetres?',
    diagram: {
      kind: 'water-transfer',
      caption: 'Figure 34: Water poured from full cylinder (r = 7 cm, h = 18 cm) into rectangular tank (22 cm × 14 cm × 15 cm).',
    },
    shortValidation: {
      expectedDisplay: '9 cm',
      acceptedNumericValues: [9],
      tolerance: 0.05,
      acceptedUnits: ['cm'],
      unitDisplay: 'cm',
      formatHint: 'Enter a whole number in cm (e.g., 9).',
    },
    discussion: {
      correctAnswer: '$9\\text{ cm}$',
      theoreticalFoundation:
        'When an incompressible liquid is transferred without spilling, its volume remains conserved ($V_{\\text{cyl}} = V_{\\text{water in tank}}$). Setting $\\pi r^2 h_{\\text{cyl}} = l \\cdot w \\cdot h_{\\text{water}}$ solves directly for the new water level.',
      keyConceptReminder:
        'Verify that the resulting water depth ($9\\text{ cm}$) does not exceed the tank’s height ($15\\text{ cm}$), confirming there is no overflow.',
      formulaHighlights: ['V_{\\text{water}} = \\pi r^2 h_{\\text{cyl}}', 'h_{\\text{water}} = \\frac{V_{\\text{water}}}{l \\cdot w}'],
      systematicSolution: [
        'Compute the volume of water from the cylindrical bucket: $V = \\dfrac{22}{7} \\times 7^2 \\times 18 = 154 \\times 18 = 2,772\\text{ cm}^3$.',
        'Compute the base area of the rectangular tank: $A_{\\text{tank}} = 22 \\times 14 = 308\\text{ cm}^2$.',
        'Divide the water volume by the tank’s base area: $h_{\\text{water}} = \\dfrac{2,772}{308} = 9\\text{ cm}$.',
        'Check overflow condition: $9\\text{ cm} < 15\\text{ cm}$, so all water fits inside the tank.',
      ],
      finalConclusion: 'The depth of the water inside the rectangular tank is $9\\text{ cm}$.',
      narrationScript:
        'For Question 34, the correct answer is 9 centimetres. The volume of water in the cylinder is 22 over 7 times 7 squared times 18, which is 2,772 cubic centimetres. Dividing 2,772 by the rectangular tank base area of 22 times 14, which is 308 square centimetres, gives a water depth of 9 centimetres.',
    },
  },
  {
    id: 35,
    type: 'short',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 10,
    indicatorLabel: 'Additional Variation · Total perimeter of a quarter-circle sector',
    learningObjective: 'Distinguish between arc length and total closed perimeter of a quarter-circle (arc plus two radii).',
    difficulty: 'Proficient',
    stimulusContext: 'Garden Edging Estimation',
    prompt:
      'A corner flower bed is shaped like a quarter-circle with a radius of $14\\text{ m}$. Using $\\pi = \\dfrac{22}{7}$, calculate the total perimeter of the flower bed, including both straight borders and the curved outer arc (in $\\text{m}$).',
    narrationPrompt:
      'Question 35. A corner flower bed is shaped like a quarter-circle with a radius of 14 metres. Using pi equals 22 over 7, calculate the total perimeter of the flower bed, including both straight borders and the curved outer arc in metres.',
    diagram: {
      kind: 'quarter-circle-perimeter',
      caption: 'Figure 35: Quarter-circle flower bed with radius 14 m.',
    },
    shortValidation: {
      expectedDisplay: '50 m',
      acceptedNumericValues: [50],
      tolerance: 0.05,
      acceptedUnits: ['m'],
      unitDisplay: 'm',
      formatHint: 'Enter a whole number in metres (e.g., 50).',
    },
    discussion: {
      correctAnswer: '$50\\text{ m}$',
      theoreticalFoundation:
        'The perimeter of a closed circular sector consists of the curved arc length PLUS the two straight radii that enclose the sector.',
      keyConceptReminder:
        'Do not stop at the arc length ($22\\text{ m}$)! A closed quarter-circle boundary always includes $2r = 28\\text{ m}$ in addition to the quarter-circumference.',
      formulaHighlights: ['\\text{Arc Length} = \\frac{1}{4}(2\\pi r) = \\frac{1}{2}\\pi r', 'P_{\\text{quarter}} = \\frac{1}{2}\\pi r + 2r'],
      systematicSolution: [
        'Calculate the curved quarter-circle arc length: $\\text{Arc} = \\dfrac{1}{4} \\times 2 \\times \\dfrac{22}{7} \\times 14 = \\dfrac{1}{2} \\times 44 = 22\\text{ m}$.',
        'Add the two straight radial edges of length $14\\text{ m}$ each: $14 + 14 = 28\\text{ m}$.',
        'Sum to find the total perimeter: $P = 22 + 28 = 50\\text{ m}$.',
      ],
      finalConclusion: 'The total perimeter of the quarter-circle flower bed is $50\\text{ m}$.',
      narrationScript:
        'For Question 35, the correct answer is 50 metres. The curved arc is one-fourth of the full circumference, which is one-fourth times 2 times 22 over 7 times 14, giving 22 metres. Adding the two straight radii of 14 metres each gives 22 plus 28, equalling a total perimeter of 50 metres.',
    },
  },
  // Questions 36–40: Extended Mathematical Essay (5 questions × 6 points = 30 points)
  {
    id: 36,
    type: 'essay',
    points: 6,
    topic: 'Pythagorean Theorem',
    indicatorNumber: 4,
    indicatorLabel: 'Indicator 4 · Proving a right-angled triangle and analyzing its altitude',
    learningObjective: 'Use the Converse of the Pythagorean Theorem to prove right-angled geometry, then calculate area and hypotenuse altitude.',
    difficulty: 'Advanced',
    stimulusContext: 'Structural Truss Verification',
    prompt:
      'A triangular steel truss frame has side lengths of $8\\text{ cm}$, $15\\text{ cm}$, and $17\\text{ cm}$.\n\n(a) Prove mathematically whether the triangle is right-angled, explicitly stating the theorem used.\n(b) Calculate the area of the triangle.\n(c) Determine the perpendicular altitude drawn from the right-angle vertex to the $17\\text{ cm}$ side (express your answer both as an exact fraction and rounded to 2 decimal places).',
    narrationPrompt:
      'Question 36, Extended Mathematical Essay. A triangular steel truss frame has side lengths of 8 centimetres, 15 centimetres, and 17 centimetres. Part a: Prove mathematically whether the triangle is right-angled, explicitly stating the theorem used. Part b: Calculate the area of the triangle. Part c: Determine the perpendicular altitude drawn from the right-angle vertex to the 17-centimetre side, both as an exact fraction and rounded to 2 decimal places.',
    diagram: {
      kind: 'triangle-converse-8-15-17',
      caption: 'Figure 36: Triangle with side lengths 8 cm, 15 cm, and 17 cm.',
    },
    essayRubric: [
      {
        id: 'c1',
        title: 'Mathematical Concept & Theory',
        maxPoints: 1,
        description: 'Identifies the Converse of the Pythagorean Theorem and selects the longest side (17 cm) as the candidate hypotenuse.',
        requiredSignals: [['converse', 'pythagorean', 'longest', 'hypotenuse']],
      },
      {
        id: 'c2',
        title: 'Formula Selection',
        maxPoints: 1,
        description: 'States $a^2 + b^2 = c^2$ and the triangle area formula $A = \\frac{1}{2}bh$.',
        requiredSignals: [['a^2', 'a²', '8^2', '8²', '1/2', '0.5', 'area']],
      },
      {
        id: 'c3',
        title: 'Systematic Working',
        maxPoints: 2,
        description: 'Computes $8^2 + 15^2 = 64 + 225 = 289$ and compares with $17^2 = 289$; sets up $\\frac{1}{2}(17)h = 60$.',
        requiredSignals: [['64', '225'], ['289']],
      },
      {
        id: 'c4',
        title: 'Accuracy of Calculation',
        maxPoints: 1,
        description: 'Correctly evaluates Area $= 60$ and altitude $h = 120/17 \\approx 7.06$.',
        requiredSignals: [['60'], ['120/17', '7.06', '7.058']],
      },
      {
        id: 'c5',
        title: 'Final Conclusion & Units',
        maxPoints: 1,
        description: 'Concludes the triangle is right-angled with correct units (cm², cm).',
        requiredSignals: [['right-angled', 'right angled', 'right triangle', '90'], ['cm']],
      },
    ],
    discussion: {
      correctAnswer: 'Right-angled triangle ($8^2 + 15^2 = 17^2 = 289$); Area $= 60\\text{ cm}^2$; Altitude $h = \\dfrac{120}{17}\\text{ cm} \\approx 7.06\\text{ cm}$.',
      theoreticalFoundation:
        'The Converse of the Pythagorean Theorem states that if the square of the longest side $c$ of a triangle equals the sum of the squares of the other two sides $a$ and $b$ ($a^2 + b^2 = c^2$), then the angle opposite side $c$ is exactly $90^\\circ$. Furthermore, the area of any triangle is invariant regardless of which side is chosen as the base.',
      keyConceptReminder:
        'Equating two expressions for the same triangle’s area ($\\frac{1}{2}ab = \\frac{1}{2}ch$) is the cleanest method to find the altitude to the hypotenuse.',
      formulaHighlights: ['a^2 + b^2 \\stackrel{?}{=} c^2', 'A = \\frac{1}{2}ab = \\frac{1}{2}ch', 'h = \\frac{ab}{c}'],
      systematicSolution: [
        'Part (a): Identify the longest side $c = 17\\text{ cm}$, and the two shorter sides $a = 8\\text{ cm}$, $b = 15\\text{ cm}$.',
        'Compute $a^2 + b^2 = 8^2 + 15^2 = 64 + 225 = 289$.',
        'Compute $c^2 = 17^2 = 289$. Since $a^2 + b^2 = c^2$, by the Converse of the Pythagorean Theorem, the triangle is right-angled opposite the $17\\text{ cm}$ side.',
        'Part (b): Because the $8\\text{ cm}$ and $15\\text{ cm}$ sides are perpendicular legs, $A = \\dfrac{1}{2} \\times 8 \\times 15 = 60\\text{ cm}^2$.',
        'Part (c): Using $17\\text{ cm}$ as the base with perpendicular altitude $h$, $\\dfrac{1}{2} \\times 17 \\times h = 60 \\Rightarrow 17h = 120 \\Rightarrow h = \\dfrac{120}{17}\\text{ cm} \\approx 7.06\\text{ cm}$.',
      ],
      finalConclusion:
        'The triangle is proved right-angled, has an area of $60\\text{ cm}^2$, and its altitude to the $17\\text{ cm}$ hypotenuse is $\\dfrac{120}{17}\\text{ cm}$ ($\\approx 7.06\\text{ cm}$).',
      modelAnswer:
        'Let a = 8 cm, b = 15 cm, and the longest side c = 17 cm. Applying the Converse of the Pythagorean Theorem, we test whether a² + b² = c²: 8² + 15² = 64 + 225 = 289, and c² = 17² = 289. Since 8² + 15² = 17², the triangle is right-angled at the vertex opposite the 17 cm side. Next, using the perpendicular legs, the area is A = (1/2) × 8 × 15 = 60 cm². Finally, equating the area using the 17 cm hypotenuse as base gives (1/2) × 17 × h = 60, so h = 120/17 cm ≈ 7.06 cm.',
      rubricBreakdown: [
        { criterion: '1. Mathematical concept & theory', points: 1, expectation: 'Identifies the Converse of the Pythagorean Theorem and selects 17 cm as the longest side.' },
        { criterion: '2. Formula selection', points: 1, expectation: 'States a² + b² = c² and A = ½bh correctly.' },
        { criterion: '3. Systematic working', points: 2, expectation: 'Shows 64 + 225 = 289 = 17² and sets up ½(17)h = 60.' },
        { criterion: '4. Accuracy of calculation', points: 1, expectation: 'Obtains Area = 60 and h = 120/17 ≈ 7.06 accurately.' },
        { criterion: '5. Final conclusion & units', points: 1, expectation: 'States a clear conclusion with cm² and cm units.' },
      ],
      narrationScript:
        'For Question 36, we first test the Converse of the Pythagorean Theorem using the longest side 17 centimetres. Since 8 squared plus 15 squared equals 64 plus 225, which equals 289, and 17 squared also equals 289, the triangle is proved to be right-angled. Second, using the two perpendicular legs, the area equals one-half times 8 times 15, which is 60 square centimetres. Third, using the 17-centimetre hypotenuse as the base, one-half times 17 times the altitude h equals 60, yielding an exact altitude of 120 over 17 centimetres, or approximately 7.06 centimetres.',
    },
  },
  {
    id: 37,
    type: 'essay',
    points: 6,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 29,
    indicatorLabel: 'Indicator 29 · Large semicircle minus two congruent inscribed semicircles',
    learningObjective: 'Analyze nested semicircular regions, compute uncovered area, and prove the proportional fraction.',
    difficulty: 'Advanced',
    stimulusContext: 'Architectural Dome Inlay',
    prompt:
      'A large semicircle has a radius of $R = 14\\text{ cm}$ (diameter $28\\text{ cm}$). Inside it, resting along the exact same horizontal diameter, lie two congruent smaller semicircles side by side, each with a radius of $r = 7\\text{ cm}$ (diameter $14\\text{ cm}$ each, touching at the center of the large diameter).\n\n(a) Using $\\pi = \\dfrac{22}{7}$, calculate the area of the large semicircle and the combined area of the two smaller semicircles.\n(b) Determine the area of the large semicircle that is NOT covered by the two smaller semicircles.\n(c) Prove algebraically what fraction of the large semicircle remains uncovered.',
    narrationPrompt:
      'Question 37, Extended Mathematical Essay. A large semicircle has a radius of 14 centimetres. Inside it, resting along the same diameter, lie two congruent smaller semicircles side by side, each with a radius of 7 centimetres. Part a: Using pi equals 22 over 7, calculate the area of the large semicircle and the combined area of the two smaller semicircles. Part b: Determine the area of the large semicircle not covered by the two smaller semicircles. Part c: Prove algebraically what fraction of the large semicircle remains uncovered.',
    diagram: {
      kind: 'semicircle-two-inner',
      caption: 'Figure 37: Large semicircle (R = 14 cm) containing two side-by-side semicircles (r = 7 cm each).',
    },
    essayRubric: [
      {
        id: 'c1',
        title: 'Mathematical Concept & Theory',
        maxPoints: 1,
        description: 'Recognizes region subtraction and notes that two congruent semicircles of radius 7 cm form one full circle of radius 7 cm.',
        requiredSignals: [['semicircle', 'subtract', 'uncovered', 'large']],
      },
      {
        id: 'c2',
        title: 'Formula Selection',
        maxPoints: 1,
        description: 'Uses $A_{\\text{semi}} = \\frac{1}{2}\\pi r^2$ properly for both radii.',
        requiredSignals: [['1/2', '0.5', 'pi', 'π', 'r^2', 'r²', '14^2', '14²']],
      },
      {
        id: 'c3',
        title: 'Systematic Working',
        maxPoints: 2,
        description: 'Computes $A_{\\text{large}} = 308$ and $A_{\\text{small, total}} = 2 \\times 77 = 154$, and shows algebraic ratio.',
        requiredSignals: [['308'], ['154', '77']],
      },
      {
        id: 'c4',
        title: 'Accuracy of Calculation',
        maxPoints: 1,
        description: 'Correctly obtains uncovered area $154\\text{ cm}^2$ and fraction $\\frac{1}{2}$ (50%).',
        requiredSignals: [['154'], ['1/2', '0.5', 'half', '50%']],
      },
      {
        id: 'c5',
        title: 'Final Conclusion & Units',
        maxPoints: 1,
        description: 'States final uncovered area in $\\text{cm}^2$ and exact fraction clearly.',
        requiredSignals: [['cm'], ['154']],
      },
    ],
    discussion: {
      correctAnswer: 'Large semicircle $= 308\\text{ cm}^2$; two small semicircles $= 154\\text{ cm}^2$; uncovered area $= 154\\text{ cm}^2$ ($\\dfrac{1}{2}$ of the large semicircle).',
      theoreticalFoundation:
        'Two congruent semicircles of radius $r = \\frac{R}{2}$ have a combined area equal to one full circle of radius $\\frac{R}{2}$: $\\pi (R/2)^2 = \\frac{1}{4}\\pi R^2$. Since the large semicircle has area $\\frac{1}{2}\\pi R^2$, the two smaller semicircles cover exactly half of it.',
      keyConceptReminder:
        'Check geometric fit: the two small diameters ($14\\text{ cm} + 14\\text{ cm} = 28\\text{ cm}$) span the large diameter exactly, and their heights ($7\\text{ cm}$) fit cleanly inside the large semicircle ($14\\text{ cm}$).',
      formulaHighlights: ['A_{\\text{large}} = \\frac{1}{2}\\pi R^2', 'A_{\\text{2 small}} = 2 \\cdot \\frac{1}{2}\\pi r^2 = \\pi r^2', 'A_{\\text{uncovered}} = A_{\\text{large}} - A_{\\text{2 small}}'],
      systematicSolution: [
        'Part (a): Area of the large semicircle ($R = 14\\text{ cm}$): $A_{\\text{large}} = \\dfrac{1}{2} \\times \\dfrac{22}{7} \\times 14^2 = 11 \\times 28 = 308\\text{ cm}^2$.',
        'Area of one small semicircle ($r = 7\\text{ cm}$): $A_{\\text{small}} = \\dfrac{1}{2} \\times \\dfrac{22}{7} \\times 7^2 = 11 \\times 7 = 77\\text{ cm}^2$. Combined area of two small semicircles: $2 \\times 77 = 154\\text{ cm}^2$.',
        'Part (b): Subtract to find the uncovered area: $A_{\\text{uncovered}} = 308 - 154 = 154\\text{ cm}^2$.',
        'Part (c): Algebraically, since $r = \\dfrac{R}{2}$, $\\dfrac{A_{\\text{uncovered}}}{A_{\\text{large}}} = \\dfrac{\\frac{1}{2}\\pi R^2 - \\pi(R/2)^2}{\\frac{1}{2}\\pi R^2} = \\dfrac{\\frac{1}{2} - \\frac{1}{4}}{\\frac{1}{2}} = \\dfrac{\\frac{1}{4}}{\\frac{1}{2}} = \\dfrac{1}{2}$.',
      ],
      finalConclusion:
        'The uncovered area is $154\\text{ cm}^2$, which is exactly $\\dfrac{1}{2}$ (50%) of the large semicircle.',
      modelAnswer:
        'For the large semicircle (R = 14 cm), A_large = (1/2) × (22/7) × 14² = 308 cm². Each smaller semicircle (r = 7 cm) has area (1/2) × (22/7) × 7² = 77 cm², so two smaller semicircles together cover 2 × 77 = 154 cm² (equivalent to one full circle of radius 7 cm). Subtracting gives an uncovered area of 308 - 154 = 154 cm². Algebraically, since r = R/2, the two small semicircles have area π(R/2)² = (1/4)πR², whereas the large semicircle has area (1/2)πR². Thus the uncovered area is (1/2)πR² - (1/4)πR² = (1/4)πR², which is exactly 1/2 of the large semicircle.',
      rubricBreakdown: [
        { criterion: '1. Mathematical concept & theory', points: 1, expectation: 'Applies composite area subtraction and relates the two small semicircles to the large semicircle.' },
        { criterion: '2. Formula selection', points: 1, expectation: 'Applies A = ½πr² accurately.' },
        { criterion: '3. Systematic working', points: 2, expectation: 'Computes 308 cm² and 154 cm², plus an algebraic proof of the ratio.' },
        { criterion: '4. Accuracy of calculation', points: 1, expectation: 'Obtains 154 cm² and proves fraction = 1/2.' },
        { criterion: '5. Final conclusion & units', points: 1, expectation: 'States final result clearly with cm² units.' },
      ],
      narrationScript:
        'For Question 37, the large semicircle of radius 14 centimetres has area one-half times 22 over 7 times 14 squared, which equals 308 square centimetres. Each smaller semicircle of radius 7 centimetres has area 77 square centimetres, so together they cover 154 square centimetres. Subtracting 154 from 308 leaves an uncovered area of 154 square centimetres. Algebraically, because the small radius is half the large radius, the uncovered region is exactly one-half of the large semicircle.',
    },
  },
  {
    id: 38,
    type: 'essay',
    points: 6,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 30,
    indicatorLabel: 'Indicator 30 · Pool volume, litre conversion, and pump fill duration',
    learningObjective: 'Convert rectangular prism volume from cubic metres to litres, compute fill time from a volumetric flow rate, and evaluate a time claim.',
    difficulty: 'Proficient',
    stimulusContext: 'Hydraulic Pump Scheduling',
    prompt:
      'An empty rectangular swimming pool measures $8\\text{ m}$ long, $6\\text{ m}$ wide, and $1.5\\text{ m}$ deep. A water pump fills the pool at a constant rate of $120\\text{ litres per minute}$.\n\n(a) Calculate the total volume of the pool in cubic metres and convert it into litres (remember $1\\text{ m}^3 = 1,000\\text{ litres}$).\n(b) Determine the exact time required to fill the empty pool completely, in both minutes and hours.\n(c) The facility manager claims the pool will be completely full after $9\\text{ hours}$ of continuous pumping. Evaluate this claim mathematically.',
    narrationPrompt:
      'Question 38, Extended Mathematical Essay. An empty rectangular swimming pool measures 8 metres long, 6 metres wide, and 1.5 metres deep. A water pump fills the pool at a constant rate of 120 litres per minute. Part a: Calculate the total volume of the pool in cubic metres and convert it into litres. Part b: Determine the exact time required to fill the empty pool completely, in both minutes and hours. Part c: Evaluate the manager claim that the pool will be full after 9 hours.',
    diagram: {
      kind: 'pool-pump-rate',
      caption: 'Figure 38: Pool (8 m × 6 m × 1.5 m) filled at 120 litres/min.',
    },
    essayRubric: [
      {
        id: 'c1',
        title: 'Mathematical Concept & Theory',
        maxPoints: 1,
        description: 'Identifies volume of a cuboid, m³-to-litres conversion ($1\\text{ m}^3 = 1,000\\text{ L}$), and rate formula $\\text{Time} = \\text{Volume} / \\text{Rate}$.',
        requiredSignals: [['1000', '1,000', 'litre', 'liter', 'rate']],
      },
      {
        id: 'c2',
        title: 'Formula Selection',
        maxPoints: 1,
        description: 'Uses $V = l \\times w \\times h$ and $t = V / r$.',
        requiredSignals: [['8', '6', '1.5'], ['120']],
      },
      {
        id: 'c3',
        title: 'Systematic Working',
        maxPoints: 2,
        description: 'Shows $V = 72\\text{ m}^3 = 72,000\\text{ L}$, $t = 72,000 / 120 = 600\\text{ min} = 10\\text{ h}$, and evaluates $9\\text{ h}$.',
        requiredSignals: [['72'], ['72000', '600']],
      },
      {
        id: 'c4',
        title: 'Accuracy of Calculation',
        maxPoints: 1,
        description: 'Correctly calculates $600\\text{ minutes}$ ($10\\text{ hours}$) and $64,800\\text{ L}$ (or $90\\%$) at $9\\text{ hours}$.',
        requiredSignals: [['600'], ['10']],
      },
      {
        id: 'c5',
        title: 'Final Conclusion & Units',
        maxPoints: 1,
        description: 'Explicitly rejects the 9-hour claim with correct units (m³, litres, minutes, hours).',
        requiredSignals: [['false', 'incorrect', 'not full', 'no', 'cannot', '1 hour', 'more']],
      },
    ],
    discussion: {
      correctAnswer: 'Volume $= 72\\text{ m}^3 = 72,000\\text{ litres}$; fill time $= 600\\text{ minutes} = 10\\text{ hours}$; manager’s $9$-hour claim is FALSE.',
      theoreticalFoundation:
        'Volume in cubic metres converts to litres via $1\\text{ m}^3 = 1,000\\text{ L}$ because $1\\text{ m} = 10\\text{ dm}$, so $1\\text{ m}^3 = 10^3\\text{ dm}^3 = 1,000\\text{ litres}$. Once volume and pump rate share the same capacity unit (litres), dividing total capacity by flow rate yields exact fill duration.',
      keyConceptReminder:
        'Never divide cubic metres directly by litres per minute without converting units first!',
      formulaHighlights: ['V = l \\cdot w \\cdot h', '1\\text{ m}^3 = 1,000\\text{ litres}', '\\text{Time} = \\frac{\\text{Volume (L)}}{\\text{Rate (L/min)}}'],
      systematicSolution: [
        'Part (a): Calculate pool volume in cubic metres: $V = 8 \\times 6 \\times 1.5 = 72\\text{ m}^3$.',
        'Convert to litres: $V = 72 \\times 1,000 = 72,000\\text{ litres}$.',
        'Part (b): Divide by the pump rate of $120\\text{ L/min}$: $t = \\dfrac{72,000}{120} = 600\\text{ minutes}$.',
        'Convert minutes to hours: $\\dfrac{600}{60} = 10\\text{ hours}$.',
        'Part (c): In $9\\text{ hours}$ ($9 \\times 60 = 540\\text{ minutes}$), the pump delivers only $540 \\times 120 = 64,800\\text{ litres}$ ($90\\%$ of the pool), leaving $7,200\\text{ litres}$ unfilled. Therefore, the manager’s claim is false.',
      ],
      finalConclusion:
        'The pool holds $72,000\\text{ litres}$ and requires $600\\text{ minutes}$ ($10\\text{ hours}$) to fill completely, so it will NOT be full after $9\\text{ hours}$.',
      modelAnswer:
        'First, the pool volume is V = 8 × 6 × 1.5 = 72 m³. Using 1 m³ = 1,000 litres, the capacity is 72 × 1,000 = 72,000 litres. Dividing by the pump rate of 120 litres/minute gives t = 72,000 / 120 = 600 minutes, which equals 600 / 60 = 10 hours. After 9 hours (540 minutes), only 540 × 120 = 64,800 litres (90% capacity) have been pumped, leaving 7,200 litres still empty. Thus, the manager’s claim is false; 1 additional hour is needed.',
      rubricBreakdown: [
        { criterion: '1. Mathematical concept & theory', points: 1, expectation: 'States m³-to-litres conversion and rate-time relationship.' },
        { criterion: '2. Formula selection', points: 1, expectation: 'Selects V = lwh and Time = Volume / Rate.' },
        { criterion: '3. Systematic working', points: 2, expectation: 'Shows 72 m³ -> 72,000 L -> 600 min -> 10 h and tests 9 h.' },
        { criterion: '4. Accuracy of calculation', points: 1, expectation: 'Computes 600 minutes (10 hours) accurately.' },
        { criterion: '5. Final conclusion & units', points: 1, expectation: 'Rejects the 9-hour claim with proper units.' },
      ],
      narrationScript:
        'For Question 38, the pool volume is 8 times 6 times 1.5, which equals 72 cubic metres. Converting to litres by multiplying by 1,000 gives 72,000 litres. Dividing 72,000 by the flow rate of 120 litres per minute gives 600 minutes, which is exactly 10 hours. Because 9 hours is 540 minutes, only 64,800 litres are pumped by then, so the manager claim is false.',
    },
  },
  {
    id: 39,
    type: 'essay',
    points: 6,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 32,
    indicatorLabel: 'Indicator 32 · Composite solid of a cylinder topped by a hemisphere',
    learningObjective: 'Decompose a composite 3D solid into cylindrical and hemispherical volumes and compute exact total capacity.',
    difficulty: 'Advanced',
    stimulusContext: 'Pressurized Capsule Engineering',
    prompt:
      'A chemical storage capsule is formed by attaching a solid hemisphere cleanly onto the top circular face of a vertical right cylinder. Both the cylinder and the hemisphere share the exact same radius $r = 7\\text{ cm}$, and the cylindrical portion has a height of $h = 10\\text{ cm}$.\n\nUsing $\\pi = \\dfrac{22}{7}$:\n(a) Calculate the volume of the cylindrical portion.\n(b) Calculate the volume of the hemispherical cap (state both the exact fraction and decimal rounded to 2 decimal places).\n(c) Determine the total volume of the composite solid.',
    narrationPrompt:
      'Question 39, Extended Mathematical Essay. A storage capsule consists of a vertical cylinder topped by a hemisphere of the exact same radius. Both have a radius of 7 centimetres, and the cylindrical section has a height of 10 centimetres. Using pi equals 22 over 7: Part a, calculate the volume of the cylindrical portion. Part b, calculate the volume of the hemispherical cap. Part c, determine the total volume of the composite solid.',
    diagram: {
      kind: 'cylinder-hemisphere',
      caption: 'Figure 39: Composite solid made of cylinder (r = 7 cm, h = 10 cm) and hemisphere (r = 7 cm).',
    },
    essayRubric: [
      {
        id: 'c1',
        title: 'Mathematical Concept & Theory',
        maxPoints: 1,
        description: 'Decomposes composite solid into cylinder + hemisphere ($\\frac{1}{2}$ sphere) with shared radius.',
        requiredSignals: [['hemisphere', 'cylinder', 'composite', 'half']],
      },
      {
        id: 'c2',
        title: 'Formula Selection',
        maxPoints: 1,
        description: 'Selects $V_{\\text{cyl}} = \\pi r^2 h$ and $V_{\\text{hemi}} = \\frac{2}{3}\\pi r^3$.',
        requiredSignals: [['2/3', '4/3', 'r^3', 'r³', '7^3']],
      },
      {
        id: 'c3',
        title: 'Systematic Working',
        maxPoints: 2,
        description: 'Computes cylinder volume ($1,540$) and hemisphere volume ($\\frac{2,156}{3} = 718\\frac{2}{3}$) separately, then adds.',
        requiredSignals: [['1540'], ['2156/3', '718.6', '718 2/3']],
      },
      {
        id: 'c4',
        title: 'Accuracy of Calculation',
        maxPoints: 1,
        description: 'Obtains total volume $2,258\\frac{2}{3}\\text{ cm}^3$ or $\\approx 2,258.67\\text{ cm}^3$ (or $6,776/3$).',
        requiredSignals: [['2258.67', '2258.66', '2258 2/3', '6776/3']],
      },
      {
        id: 'c5',
        title: 'Final Conclusion & Units',
        maxPoints: 1,
        description: 'Provides clear final statement with cubic centimetres ($\\text{cm}^3$).',
        requiredSignals: [['cm']],
      },
    ],
    discussion: {
      correctAnswer: 'Cylinder $= 1,540\\text{ cm}^3$; Hemisphere $= 718\\dfrac{2}{3}\\text{ cm}^3 \\approx 718.67\\text{ cm}^3$; Total Volume $= 2,258\\dfrac{2}{3}\\text{ cm}^3 \\approx 2,258.67\\text{ cm}^3$.',
      theoreticalFoundation:
        'Composite solids are analyzed by partitioning them into standard elementary solids whose volumes are additive. A hemisphere has exactly half the volume of a sphere of the same radius: $V_{\\text{hemi}} = \\frac{1}{2}\\left(\\frac{4}{3}\\pi r^3\\right) = \\frac{2}{3}\\pi r^3$.',
      keyConceptReminder:
        'Be careful not to use $\\frac{4}{3}\\pi r^3$ for a hemisphere—a hemisphere is half a sphere, so its coefficient is $\\frac{2}{3}$.',
      formulaHighlights: ['V_{\\text{cyl}} = \\pi r^2 h', 'V_{\\text{hemi}} = \\frac{2}{3}\\pi r^3', 'V_{\\text{total}} = V_{\\text{cyl}} + V_{\\text{hemi}}'],
      systematicSolution: [
        'Part (a): Calculate the cylinder volume ($r = 7\\text{ cm}$, $h = 10\\text{ cm}$): $V_{\\text{cyl}} = \\dfrac{22}{7} \\times 7^2 \\times 10 = 154 \\times 10 = 1,540\\text{ cm}^3$.',
        'Part (b): Calculate the hemisphere volume ($r = 7\\text{ cm}$): $V_{\\text{hemi}} = \\dfrac{2}{3} \\times \\dfrac{22}{7} \\times 7^3 = \\dfrac{2}{3} \\times 22 \\times 49 = \\dfrac{2,156}{3}\\text{ cm}^3 = 718\\dfrac{2}{3}\\text{ cm}^3 \\approx 718.67\\text{ cm}^3$.',
        'Part (c): Add both component volumes: $V_{\\text{total}} = 1,540 + 718\\dfrac{2}{3} = 2,258\\dfrac{2}{3}\\text{ cm}^3 = \\dfrac{6,776}{3}\\text{ cm}^3 \\approx 2,258.67\\text{ cm}^3$.',
      ],
      finalConclusion:
        'The total volume of the composite solid is $2,258\\dfrac{2}{3}\\text{ cm}^3$ (approximately $2,258.67\\text{ cm}^3$).',
      modelAnswer:
        'The solid is composed of a cylinder and a hemisphere of radius r = 7 cm. First, V_cylinder = (22/7) × 7² × 10 = 154 × 10 = 1,540 cm³. Next, a hemisphere has half the volume of a sphere, so V_hemisphere = (2/3)πr³ = (2/3) × (22/7) × 7³ = (2/3) × 22 × 49 = 2,156/3 = 718 2/3 cm³ ≈ 718.67 cm³. Adding both components yields V_total = 1,540 + 718 2/3 = 2,258 2/3 cm³ (6,776/3 cm³ ≈ 2,258.67 cm³).',
      rubricBreakdown: [
        { criterion: '1. Mathematical concept & theory', points: 1, expectation: 'Separates the composite solid into cylinder + hemisphere (half sphere).' },
        { criterion: '2. Formula selection', points: 1, expectation: 'Uses πr²h and (2/3)πr³ properly.' },
        { criterion: '3. Systematic working', points: 2, expectation: 'Computes 1,540 and 2,156/3 separately and sums them.' },
        { criterion: '4. Accuracy of calculation', points: 1, expectation: 'Finds 2,258 2/3 cm³ (≈ 2,258.67 cm³).' },
        { criterion: '5. Final conclusion & units', points: 1, expectation: 'States final volume clearly with cm³.' },
      ],
      narrationScript:
        'For Question 39, we decompose the solid into a cylinder and a hemisphere of radius 7 centimetres. The cylinder volume is 22 over 7 times 7 squared times 10, giving 1,540 cubic centimetres. The hemisphere volume is two-thirds times 22 over 7 times 7 cubed, which equals 2,156 over 3, or 718 and two-thirds cubic centimetres, approximately 718.67. Adding them together gives a total volume of 2,258 and two-thirds cubic centimetres, or approximately 2,258.67 cubic centimetres.',
    },
  },
  {
    id: 40,
    type: 'essay',
    points: 6,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 17,
    indicatorLabel: 'Additional Variation · Evaluating dimensional scaling claims on cylinder volume & surface area',
    learningObjective: 'Evaluate a mathematical claim by computing and comparing both volume and total surface area of two closed cylinders.',
    difficulty: 'Advanced',
    stimulusContext: 'Packaging Engineering Claim Audit',
    prompt:
      'A packaging company produces two closed cylindrical metal cans of identical height $h = 10\\text{ cm}$. Can A has radius $r_A = 7\\text{ cm}$, while Can B has radius $r_B = 14\\text{ cm}$.\n\nA junior designer claims:\n*"Because Can B has twice the radius of Can A while keeping the same height, Can B holds twice as much liquid and requires twice as much sheet metal for its total surface area."*\n\nUsing $\\pi = \\dfrac{22}{7}$, mathematically evaluate BOTH parts of this claim:\n(a) Calculate the exact volume of Can A and Can B, and determine the true volume ratio.\n(b) Calculate the exact total surface area of Can A and Can B, and explain why the surface area ratio is neither $2$ nor $4$.\n(c) State your verified conclusion about each part of the designer’s claim.',
    narrationPrompt:
      'Question 40, Extended Mathematical Essay. A company produces two closed cylindrical cans of identical height 10 centimetres. Can A has radius 7 centimetres, and Can B has radius 14 centimetres. A junior designer claims that because Can B has twice the radius while keeping the same height, Can B holds twice as much liquid and requires twice as much sheet metal for its total surface area. Using pi equals 22 over 7, mathematically evaluate both parts of this claim by finding the exact volumes, exact total surface areas, and stating your verified conclusion.',
    diagram: {
      kind: 'two-cans-comparison',
      caption: 'Figure 40: Closed cylindrical cans A (r = 7 cm, h = 10 cm) and B (r = 14 cm, h = 10 cm).',
    },
    essayRubric: [
      {
        id: 'c1',
        title: 'Mathematical Concept & Theory',
        maxPoints: 1,
        description: 'Explains quadratic scaling ($r^2$) in volume and mixed scaling ($r^2$ bases vs $r$ lateral wall) in surface area.',
        requiredSignals: [['r^2', 'r²', 'lateral', 'base', 'bases', 'double']],
      },
      {
        id: 'c2',
        title: 'Formula Selection',
        maxPoints: 1,
        description: 'Uses $V = \\pi r^2 h$ and $SA = 2\\pi r^2 + 2\\pi r h = 2\\pi r(r + h)$.',
        requiredSignals: [['2πr', '2\\pi r', '2*pi*r', 'r+h', 'r + h', 'pi*r^2', '2(22/7)', '7 + 10', '14 + 10', 'πr²']],
      },
      {
        id: 'c3',
        title: 'Systematic Working',
        maxPoints: 2,
        description: 'Computes $V_A = 1,540$, $V_B = 6,160$, $SA_A = 748$, and $SA_B = 2,112$.',
        requiredSignals: [['1540', '6160'], ['748', '2112']],
      },
      {
        id: 'c4',
        title: 'Accuracy of Calculation',
        maxPoints: 1,
        description: 'Finds volume ratio $= 4$ and surface area ratio $= 48/17 \\approx 2.82$.',
        requiredSignals: [['4'], ['48/17', '2.82', '2.823']],
      },
      {
        id: 'c5',
        title: 'Final Conclusion & Units',
        maxPoints: 1,
        description: 'Clearly states that BOTH parts of the claim are false, with $\\text{cm}^3$ and $\\text{cm}^2$ units.',
        requiredSignals: [['false', 'incorrect', 'wrong', 'neither', 'not twice'], ['cm']],
      },
    ],
    discussion: {
      correctAnswer:
        '$V_A = 1,540\\text{ cm}^3$, $V_B = 6,160\\text{ cm}^3$ ($4\\times$); $SA_A = 748\\text{ cm}^2$, $SA_B = 2,112\\text{ cm}^2$ ($\\approx 2.82\\times$). BOTH parts of the designer’s claim are FALSE.',
      theoreticalFoundation:
        'When radius doubles at constant height, the volume $\\pi r^2 h$ depends on $r^2$, so volume increases by $2^2 = 4$. Total surface area combines two parts that scale differently: the two circular bases ($2\\pi r^2$) quadruple ($4\\times$), whereas the curved lateral surface ($2\\pi r h$) only doubles ($2\\times$). A weighted sum of a $4\\times$ term and a $2\\times$ term always yields a ratio strictly between $2$ and $4$.',
      keyConceptReminder:
        'Closed cylinders have TWO circular lids ($2\\pi r^2$) plus the curved side ($2\\pi rh$).',
      formulaHighlights: ['V = \\pi r^2 h', 'SA = 2\\pi r^2 + 2\\pi r h = 2\\pi r(r + h)'],
      systematicSolution: [
        'Part (a) Volumes: $V_A = \\dfrac{22}{7} \\times 7^2 \\times 10 = 1,540\\text{ cm}^3$, and $V_B = \\dfrac{22}{7} \\times 14^2 \\times 10 = 616 \\times 10 = 6,160\\text{ cm}^3$. Volume ratio $= \\dfrac{6,160}{1,540} = 4$.',
        'Part (b) Total Surface Areas: For Can A, $2\\pi r_A^2 = 2 \\times 154 = 308\\text{ cm}^2$ and lateral $2\\pi r_A h = 2 \\times \\dfrac{22}{7} \\times 7 \\times 10 = 440\\text{ cm}^2$, giving $SA_A = 308 + 440 = 748\\text{ cm}^2$.',
        'For Can B, $2\\pi r_B^2 = 2 \\times 616 = 1,232\\text{ cm}^2$ (4× larger) and lateral $2\\pi r_B h = 2 \\times \\dfrac{22}{7} \\times 14 \\times 10 = 880\\text{ cm}^2$ (2× larger), giving $SA_B = 1,232 + 880 = 2,112\\text{ cm}^2$.',
        'Surface area ratio $= \\dfrac{2,112}{748} = \\dfrac{48}{17} \\approx 2.82$, which lies strictly between $2$ and $4$.',
        'Part (c) Conclusion: Both parts of the claim are FALSE—Can B holds $4$ times as much liquid (not $2$) and requires $\\approx 2.82$ times as much metal (not $2$).',
      ],
      finalConclusion:
        'Both parts of the designer’s claim are false: Can B has $4\\times$ the volume ($6,160\\text{ cm}^3$ vs $1,540\\text{ cm}^3$) and $\\approx 2.82\\times$ the total surface area ($2,112\\text{ cm}^2$ vs $748\\text{ cm}^2$).',
      modelAnswer:
        'Part (a): V_A = (22/7) × 7² × 10 = 1,540 cm³, and V_B = (22/7) × 14² × 10 = 6,160 cm³. Thus Can B holds 6,160 / 1,540 = 4 times as much liquid because volume is proportional to r². Part (b): For Can A, SA_A = 2(22/7)(7)(7 + 10) = 44 × 17 = 748 cm² (308 cm² bases + 440 cm² lateral). For Can B, SA_B = 2(22/7)(14)(14 + 10) = 88 × 24 = 2,112 cm² (1,232 cm² bases + 880 cm² lateral). The ratio is 2,112 / 748 = 48/17 ≈ 2.82, which is between 2 and 4 because the two circular bases quadruple while the curved lateral surface only doubles. Part (c): Both parts of the designer’s claim are false.',
      rubricBreakdown: [
        { criterion: '1. Mathematical concept & theory', points: 1, expectation: 'Explains r² scaling of volume and mixed r²/r scaling of surface area.' },
        { criterion: '2. Formula selection', points: 1, expectation: 'Uses V = πr²h and SA = 2πr(r + h) accurately.' },
        { criterion: '3. Systematic working', points: 2, expectation: 'Calculates V_A = 1,540, V_B = 6,160, SA_A = 748, SA_B = 2,112.' },
        { criterion: '4. Accuracy of calculation', points: 1, expectation: 'Computes volume ratio 4 and SA ratio ≈ 2.82 (48/17).' },
        { criterion: '5. Final conclusion & units', points: 1, expectation: 'Rejects both parts of the claim with cm³ and cm² units.' },
      ],
      narrationScript:
        'For Question 40, we test both parts of the designer claim. For volume, Can A holds 1,540 cubic centimetres, whereas Can B holds 6,160 cubic centimetres, which is 4 times as much, not twice as much, because volume depends on the radius squared. For total surface area, Can A requires 748 square centimetres while Can B requires 2,112 square centimetres, a ratio of 48 over 17 or approximately 2.82 times as much. This lies between 2 and 4 because the circular lids quadruple in area while the curved wall only doubles. Therefore, both parts of the designer claim are false.',
    },
  },
];
