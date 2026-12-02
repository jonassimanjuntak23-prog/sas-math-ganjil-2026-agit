import { AssessmentQuestion } from '../types/assessment';

export const QUESTIONS_PART_1: AssessmentQuestion[] = [
  {
    id: 1,
    type: 'mcq',
    points: 2,
    topic: 'Pythagorean Theorem',
    indicatorNumber: 1,
    indicatorLabel: 'Indicator 1 · Diagonal distance across a rectangle',
    learningObjective: 'Apply the Pythagorean Theorem to calculate the diagonal distance across a rectangular region.',
    difficulty: 'Standard',
    stimulusContext: 'Architectural Landscape Geometry',
    prompt:
      'A rectangular botanical garden measures $9\\text{ m}$ in width and $12\\text{ m}$ in length. A visitor walks along a straight diagonal path from one corner to the opposite corner. How far does the visitor walk?',
    narrationPrompt:
      'Question 1. A rectangular botanical garden measures 9 metres in width and 12 metres in length. A visitor walks along a straight diagonal path from one corner to the opposite corner. How far does the visitor walk?',
    diagram: {
      kind: 'rect-garden-diagonal',
      caption: 'Figure 1: Rectangular garden (9 m by 12 m) with straight diagonal path d.',
    },
    options: [
      { label: 'A', text: '$15\\text{ m}$' },
      { label: 'B', text: '$21\\text{ m}$' },
      { label: 'C', text: '$13.5\\text{ m}$' },
      { label: 'D', text: '$18\\text{ m}$' },
    ],
    correctOption: 'A',
    discussion: {
      correctAnswer: 'Option A: $15\\text{ m}$',
      theoreticalFoundation:
        'Every rectangle has four right ($90^\\circ$) interior angles. Drawing a diagonal divides the rectangle into two congruent right-angled triangles whose legs are the width and length of the rectangle, and whose hypotenuse is the diagonal.',
      keyConceptReminder:
        'In any right-angled triangle, the square of the hypotenuse equals the sum of the squares of the two perpendicular legs ($3\\text{-}4\\text{-}5$ triple scaled by $3$ gives $9\\text{-}12\\text{-}15$).',
      formulaHighlights: ['d^2 = w^2 + l^2', 'd = \\sqrt{w^2 + l^2}'],
      systematicSolution: [
        'Identify the given perpendicular dimensions of the rectangular garden: width $w = 9\\text{ m}$ and length $l = 12\\text{ m}$.',
        'Substitute $w = 9$ and $l = 12$ into the Pythagorean formula: $d^2 = 9^2 + 12^2$.',
        'Evaluate the squares: $d^2 = 81 + 144 = 225$.',
        'Take the positive square root because distance must be positive: $d = \\sqrt{225} = 15\\text{ m}$.',
      ],
      finalConclusion: 'The visitor walks a diagonal distance of $15\\text{ m}$.',
      narrationScript:
        'For Question 1, the correct answer is Option A, 15 metres. A rectangle contains four right angles, so the diagonal forms the hypotenuse of a right-angled triangle with legs 9 metres and 12 metres. Using the Pythagorean Theorem, d squared equals 9 squared plus 12 squared, which is 81 plus 144, giving 225. Taking the positive square root of 225 gives 15 metres.',
    },
  },
  {
    id: 2,
    type: 'mcq',
    points: 2,
    topic: 'Pythagorean Theorem',
    indicatorNumber: 2,
    indicatorLabel: 'Indicator 2 · Ladder leaning against a vertical wall',
    learningObjective: 'Model a real-world incline situation as a right-angled triangle to determine the hypotenuse length.',
    difficulty: 'Standard',
    stimulusContext: 'Structural Maintenance Modeling',
    prompt:
      'A maintenance ladder leans against a vertical building wall on level horizontal ground. The base of the ladder rests $5\\text{ m}$ away from the wall, and the top reaches a height of $12\\text{ m}$ up the wall. Determine the length of the ladder.',
    narrationPrompt:
      'Question 2. A maintenance ladder leans against a vertical building wall on level horizontal ground. The base of the ladder rests 5 metres away from the wall, and the top reaches a height of 12 metres up the wall. Determine the length of the ladder.',
    diagram: {
      kind: 'ladder-wall',
      caption: 'Figure 2: Ladder of length L leaning against a vertical wall (base 5 m, height 12 m).',
    },
    options: [
      { label: 'A', text: '$11\\text{ m}$' },
      { label: 'B', text: '$13\\text{ m}$' },
      { label: 'C', text: '$17\\text{ m}$' },
      { label: 'D', text: '$14\\text{ m}$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $13\\text{ m}$',
      theoreticalFoundation:
        'A vertical wall and level horizontal ground intersect at a $90^\\circ$ angle. The ladder acts as the slanted hypotenuse connecting the ground contact point to the upper wall contact point.',
      keyConceptReminder:
        'Always verify which side represents the hypotenuse (opposite the $90^\\circ$ angle). Here, the ladder is longest, and $(5, 12, 13)$ is a classic primitive Pythagorean triple.',
      formulaHighlights: ['L^2 = a^2 + b^2', 'L = \\sqrt{a^2 + b^2}'],
      systematicSolution: [
        'Let horizontal distance from the wall be $a = 5\\text{ m}$ and vertical height reached be $b = 12\\text{ m}$.',
        'Apply the Pythagorean Theorem for the hypotenuse $L$: $L^2 = 5^2 + 12^2$.',
        'Compute the squares and sum: $L^2 = 25 + 144 = 169$.',
        'Take the positive square root: $L = \\sqrt{169} = 13\\text{ m}$.',
      ],
      finalConclusion: 'The length of the ladder is $13\\text{ m}$.',
      narrationScript:
        'For Question 2, the correct answer is Option B, 13 metres. Because the vertical wall and level ground form a right angle, the ladder serves as the hypotenuse. Applying the Pythagorean Theorem, L squared equals 5 squared plus 12 squared, which is 25 plus 144, totalling 169. The square root of 169 is 13 metres.',
    },
  },
  {
    id: 3,
    type: 'mcq',
    points: 2,
    topic: 'Pythagorean Theorem',
    indicatorNumber: 3,
    indicatorLabel: 'Indicator 3 · Finding an unknown side of a rectangle from its diagonal',
    learningObjective: 'Rearrange the Pythagorean Theorem to solve for an unknown leg when the hypotenuse and one leg are given.',
    difficulty: 'Standard',
    stimulusContext: 'Display Hardware Specification',
    prompt:
      'A rectangular digital monitor screen has a diagonal measurement of $25\\text{ cm}$ and a horizontal width of $7\\text{ cm}$. Determine the vertical height of the screen.',
    narrationPrompt:
      'Question 3. A rectangular digital monitor screen has a diagonal measurement of 25 centimetres and a horizontal width of 7 centimetres. Determine the vertical height of the screen.',
    diagram: {
      kind: 'screen-diagonal',
      caption: 'Figure 3: Rectangular monitor screen with diagonal 25 cm and width 7 cm.',
    },
    options: [
      { label: 'A', text: '$18\\text{ cm}$' },
      { label: 'B', text: '$22\\text{ cm}$' },
      { label: 'C', text: '$24\\text{ cm}$' },
      { label: 'D', text: '$26\\text{ cm}$' },
    ],
    correctOption: 'C',
    discussion: {
      correctAnswer: 'Option C: $24\\text{ cm}$',
      theoreticalFoundation:
        'When the hypotenuse $c$ and one leg $a$ of a right-angled triangle are known, the unknown leg $b$ is found by subtracting $a^2$ from $c^2$ rather than adding.',
      keyConceptReminder:
        'A leg of a right-angled triangle must always be strictly shorter than the hypotenuse ($7\\text{-}24\\text{-}25$ is a primitive Pythagorean triple).',
      formulaHighlights: ['w^2 + h^2 = d^2', 'h = \\sqrt{d^2 - w^2}'],
      systematicSolution: [
        'Identify the hypotenuse (diagonal) $d = 25\\text{ cm}$ and known leg (width) $w = 7\\text{ cm}$.',
        'Set up the Pythagorean relation: $7^2 + h^2 = 25^2$.',
        'Isolate $h^2$: $h^2 = 25^2 - 7^2 = 625 - 49 = 576$.',
        'Extract the positive square root: $h = \\sqrt{576} = 24\\text{ cm}$.',
      ],
      finalConclusion: 'The vertical height of the screen is $24\\text{ cm}$.',
      narrationScript:
        'For Question 3, the correct answer is Option C, 24 centimetres. Since the diagonal 25 centimetres is the hypotenuse, we subtract the square of the width from the square of the diagonal. 25 squared minus 7 squared equals 625 minus 49, which is 576. The square root of 576 is 24 centimetres.',
    },
  },
  {
    id: 4,
    type: 'mcq',
    points: 2,
    topic: 'Pythagorean Theorem',
    indicatorNumber: 6,
    indicatorLabel: 'Indicator 6 · Finding rectangle width from diagonal and length',
    learningObjective: 'Solve a reverse Pythagorean problem involving scaled triples to determine the width of a rectangle.',
    difficulty: 'Standard',
    stimulusContext: 'Athletic Field Layout',
    prompt:
      'A rectangular sports field has a diagonal distance of $26\\text{ m}$ between opposite corners and a length of $24\\text{ m}$. Determine the width of the field.',
    narrationPrompt:
      'Question 4. A rectangular sports field has a diagonal distance of 26 metres between opposite corners and a length of 24 metres. Determine the width of the field.',
    diagram: {
      kind: 'rect-field-diagonal',
      caption: 'Figure 4: Rectangular field with length 24 m and diagonal 26 m.',
    },
    options: [
      { label: 'A', text: '$10\\text{ m}$' },
      { label: 'B', text: '$12\\text{ m}$' },
      { label: 'C', text: '$14\\text{ m}$' },
      { label: 'D', text: '$8\\text{ m}$' },
    ],
    correctOption: 'A',
    discussion: {
      correctAnswer: 'Option A: $10\\text{ m}$',
      theoreticalFoundation:
        'The diagonal of a rectangle creates a right-angled triangle with the length and width as legs. When the diagonal and length are known, subtracting their squares yields the square of the width.',
      keyConceptReminder:
        'Using the difference of two squares identity $a^2 - b^2 = (a - b)(a + b)$ often simplifies large calculations: $26^2 - 24^2 = (26 - 24)(26 + 24) = 2 \\times 50 = 100$.',
      formulaHighlights: ['w^2 = d^2 - l^2', 'w = \\sqrt{(d - l)(d + l)}'],
      systematicSolution: [
        'Identify the diagonal $d = 26\\text{ m}$ and length $l = 24\\text{ m}$.',
        'Apply the rearranged Pythagorean equation: $w^2 = 26^2 - 24^2$.',
        'Compute directly: $w^2 = 676 - 576 = 100$.',
        'Take the positive square root: $w = \\sqrt{100} = 10\\text{ m}$.',
      ],
      finalConclusion: 'The width of the rectangular field is $10\\text{ m}$.',
      narrationScript:
        'For Question 4, the correct answer is Option A, 10 metres. Using the rearranged Pythagorean formula, width squared equals 26 squared minus 24 squared, which is 676 minus 576, giving 100. Taking the square root of 100 yields a width of 10 metres.',
    },
  },
  {
    id: 5,
    type: 'mcq',
    points: 2,
    topic: 'Pythagorean Theorem',
    indicatorNumber: 5,
    indicatorLabel: 'Indicator 5 · Area of a square expressed in terms of its diagonal d',
    learningObjective: 'Derive a general algebraic formula for the area of a square in terms of its diagonal length d.',
    difficulty: 'Proficient',
    stimulusContext: 'Algebraic Geometric Derivation',
    prompt:
      'A square tile has a diagonal measuring $d\\text{ cm}$. Which algebraic expression correctly represents the area of the square in square centimetres?',
    narrationPrompt:
      'Question 5. A square tile has a diagonal measuring d centimetres. Which algebraic expression correctly represents the area of the square in square centimetres?',
    diagram: {
      kind: 'square-diagonal-var',
      caption: 'Figure 5: Square with equal sides s and diagonal d cm.',
    },
    options: [
      { label: 'A', text: '$d^2$' },
      { label: 'B', text: '$\\dfrac{1}{2}d^2$' },
      { label: 'C', text: '$2d^2$' },
      { label: 'D', text: '$\\dfrac{1}{4}d^2$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $\\dfrac{1}{2}d^2$',
      theoreticalFoundation:
        'In a square of side length $s$, both legs of the right-angled triangle formed by a diagonal are equal to $s$. By the Pythagorean Theorem, $s^2 + s^2 = d^2$, so $2s^2 = d^2$. Because the area of a square is $A = s^2$, solving directly for $s^2$ expresses the area in terms of $d$.',
      keyConceptReminder:
        'A square is also a rhombus with perpendicular equal diagonals $d_1 = d_2 = d$, so $A = \\frac{1}{2}d_1 d_2 = \\frac{1}{2}d^2$.',
      formulaHighlights: ['s^2 + s^2 = d^2 \\Rightarrow 2s^2 = d^2', 'A = s^2 = \\frac{1}{2}d^2'],
      systematicSolution: [
        'Let each side of the square be $s\\text{ cm}$.',
        'Apply the Pythagorean Theorem to the right triangle formed by two adjacent sides and the diagonal $d$: $s^2 + s^2 = d^2$.',
        'Combine like terms: $2s^2 = d^2$.',
        'Divide both sides by $2$: $s^2 = \\dfrac{1}{2}d^2$.',
        'Since the area of a square is $A = s^2$, we obtain $A = \\dfrac{1}{2}d^2\\text{ cm}^2$.',
      ],
      finalConclusion: 'The area of the square in terms of its diagonal $d$ is $\\dfrac{1}{2}d^2\\text{ cm}^2$.',
      narrationScript:
        'For Question 5, the correct answer is Option B, one-half d squared. Let the side of the square be s. By the Pythagorean Theorem, s squared plus s squared equals d squared, so 2 s squared equals d squared. Dividing by 2 gives s squared equals one-half d squared, which is directly the area of the square.',
    },
  },
  {
    id: 6,
    type: 'mcq',
    points: 2,
    topic: 'Pythagorean Theorem',
    indicatorNumber: 5,
    indicatorLabel: 'Additional Variation · Numerical application of square diagonal area',
    learningObjective: 'Apply the diagonal-area relationship of a square in a numerical architectural problem.',
    difficulty: 'Proficient',
    stimulusContext: 'Courtyard Paving Design',
    prompt:
      'A square stone courtyard has a diagonal pathway measuring $14\\text{ m}$ from corner to corner. Using the relationship between a square’s diagonal and its area, what is the total area of the courtyard?',
    narrationPrompt:
      'Question 6. A square stone courtyard has a diagonal pathway measuring 14 metres from corner to corner. Using the relationship between a square’s diagonal and its area, what is the total area of the courtyard?',
    diagram: {
      kind: 'square-diagonal-num',
      caption: 'Figure 6: Square stone courtyard with diagonal 14 m.',
    },
    options: [
      { label: 'A', text: '$49\\text{ m}^2$' },
      { label: 'B', text: '$98\\text{ m}^2$' },
      { label: 'C', text: '$140\\text{ m}^2$' },
      { label: 'D', text: '$196\\text{ m}^2$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $98\\text{ m}^2$',
      theoreticalFoundation:
        'Students often confuse the diagonal $d$ with the side length $s$ and erroneously compute $14^2 = 196\\text{ m}^2$. Because $d = s\\sqrt{2}$, the area is half of $d^2$.',
      keyConceptReminder:
        'For any square with diagonal $d$, $A = \\frac{d^2}{2}$ gives the exact area without needing to approximate $\\sqrt{2}$.',
      formulaHighlights: ['A = \\frac{d^2}{2}'],
      systematicSolution: [
        'Identify the given diagonal length: $d = 14\\text{ m}$.',
        'Substitute $d = 14$ into the square diagonal area formula: $A = \\dfrac{14^2}{2}$.',
        'Evaluate the numerator: $14^2 = 196$.',
        'Divide by $2$: $A = \\dfrac{196}{2} = 98\\text{ m}^2$.',
      ],
      finalConclusion: 'The total area of the square courtyard is $98\\text{ m}^2$.',
      narrationScript:
        'For Question 6, the correct answer is Option B, 98 square metres. Using the square diagonal area formula A equals d squared over 2, we substitute d equals 14. 14 squared is 196, and 196 divided by 2 equals 98 square metres.',
    },
  },
  {
    id: 7,
    type: 'mcq',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 7,
    indicatorLabel: 'Indicator 7 · Circumference of a circle given diameter',
    learningObjective: 'Calculate the circumference of a circle when the diameter is a multiple of 7 using π = 22/7.',
    difficulty: 'Standard',
    stimulusContext: 'Furniture Rim Measurement',
    prompt:
      'A circular café table has a diameter of $21\\text{ cm}$. Using $\\pi = \\dfrac{22}{7}$, calculate the circumference of the table.',
    narrationPrompt:
      'Question 7. A circular cafe table has a diameter of 21 centimetres. Using pi equals 22 over 7, calculate the circumference of the table.',
    diagram: {
      kind: 'circle-table-diameter',
      caption: 'Figure 7: Circular table top with diameter d = 21 cm.',
    },
    options: [
      { label: 'A', text: '$44\\text{ cm}$' },
      { label: 'B', text: '$66\\text{ cm}$' },
      { label: 'C', text: '$132\\text{ cm}$' },
      { label: 'D', text: '$346.5\\text{ cm}$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $66\\text{ cm}$',
      theoreticalFoundation:
        'The constant $\\pi$ is defined as the ratio of a circle’s circumference $C$ to its diameter $d$. Therefore, multiplying the diameter by $\\pi$ yields the circumference.',
      keyConceptReminder:
        'Distinguish carefully between diameter ($d = 21\\text{ cm}$) and radius ($r = 10.5\\text{ cm}$). Using $2\\pi d$ by mistake gives $132\\text{ cm}$, and computing area gives $346.5\\text{ cm}^2$.',
      formulaHighlights: ['C = \\pi d = 2\\pi r'],
      systematicSolution: [
        'Identify the given diameter $d = 21\\text{ cm}$ and the specified approximation $\\pi = \\dfrac{22}{7}$.',
        'Write the circumference formula in terms of diameter: $C = \\pi d$.',
        'Substitute the values: $C = \\dfrac{22}{7} \\times 21$.',
        'Simplify $\\dfrac{21}{7} = 3$, then multiply: $C = 22 \\times 3 = 66\\text{ cm}$.',
      ],
      finalConclusion: 'The circumference of the circular table is $66\\text{ cm}$.',
      narrationScript:
        'For Question 7, the correct answer is Option B, 66 centimetres. Using the circumference formula C equals pi times diameter with pi equals 22 over 7 and diameter 21 centimetres, 21 divided by 7 is 3, and 22 times 3 equals 66 centimetres.',
    },
  },
  {
    id: 8,
    type: 'mcq',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 8,
    indicatorLabel: 'Indicator 8 · Finding radius from circumference (reverse calculation)',
    learningObjective: 'Perform a reverse calculation on the circumference formula to solve for the radius.',
    difficulty: 'Standard',
    stimulusContext: 'Landscape Fencing Planning',
    prompt:
      'A circular garden has a perimeter fence of length (circumference) $62.8\\text{ m}$. Using $\\pi = 3.14$, determine the radius of the garden.',
    narrationPrompt:
      'Question 8. A circular garden has a circumference of 62.8 metres. Using pi equals 3.14, determine the radius of the garden.',
    diagram: {
      kind: 'circle-garden-circumference',
      caption: 'Figure 8: Circular garden with perimeter C = 62.8 m and unknown radius r.',
    },
    options: [
      { label: 'A', text: '$5\\text{ m}$' },
      { label: 'B', text: '$10\\text{ m}$' },
      { label: 'C', text: '$20\\text{ m}$' },
      { label: 'D', text: '$31.4\\text{ m}$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $10\\text{ m}$',
      theoreticalFoundation:
        'Because $C = 2\\pi r$, solving for the radius requires dividing the circumference by $2\\pi$. Dividing only by $\\pi$ gives the diameter ($20\\text{ m}$), which must then be halved.',
      keyConceptReminder:
        'Radius is half of diameter: $r = \\frac{d}{2} = \\frac{C}{2\\pi}$.',
      formulaHighlights: ['C = 2\\pi r', 'r = \\frac{C}{2\\pi}'],
      systematicSolution: [
        'Given circumference $C = 62.8\\text{ m}$ and $\\pi = 3.14$.',
        'Substitute into $C = 2\\pi r$: $62.8 = 2 \\times 3.14 \\times r$.',
        'Multiply $2 \\times 3.14 = 6.28$, giving $62.8 = 6.28r$.',
        'Divide both sides by $6.28$: $r = \\dfrac{62.8}{6.28} = 10\\text{ m}$.',
      ],
      finalConclusion: 'The radius of the circular garden is $10\\text{ m}$.',
      narrationScript:
        'For Question 8, the correct answer is Option B, 10 metres. Since circumference C equals 2 pi r, we substitute C equals 62.8 and pi equals 3.14. Two times 3.14 is 6.28. Dividing 62.8 by 6.28 gives a radius of 10 metres.',
    },
  },
  {
    id: 9,
    type: 'mcq',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 9,
    indicatorLabel: 'Indicator 9 · Area of a semicircle given diameter',
    learningObjective: 'Compute the area of a semicircular region by converting diameter to radius and halving the circle area.',
    difficulty: 'Standard',
    stimulusContext: 'Architectural Arch Window',
    prompt:
      'A semicircular window panel has a base diameter of $28\\text{ cm}$. Using $\\pi = \\dfrac{22}{7}$, calculate the area of the semicircle.',
    narrationPrompt:
      'Question 9. A semicircular window panel has a base diameter of 28 centimetres. Using pi equals 22 over 7, calculate the area of the semicircle.',
    diagram: {
      kind: 'semicircle-diameter',
      caption: 'Figure 9: Semicircle with diameter d = 28 cm.',
    },
    options: [
      { label: 'A', text: '$154\\text{ cm}^2$' },
      { label: 'B', text: '$308\\text{ cm}^2$' },
      { label: 'C', text: '$616\\text{ cm}^2$' },
      { label: 'D', text: '$1,232\\text{ cm}^2$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $308\\text{ cm}^2$',
      theoreticalFoundation:
        'A semicircle represents exactly one-half of a full circle. The area formula depends on the radius $r = \\frac{d}{2}$, not the diameter directly.',
      keyConceptReminder:
        'Always convert diameter to radius before squaring: $r = 28 \\div 2 = 14\\text{ cm}$. Forgetting to halve the diameter leads to $1,232\\text{ cm}^2$; forgetting to halve the full circle gives $616\\text{ cm}^2$.',
      formulaHighlights: ['r = \\frac{d}{2}', 'A_{\\text{semicircle}} = \\frac{1}{2}\\pi r^2'],
      systematicSolution: [
        'Find the radius from the diameter $d = 28\\text{ cm}$: $r = \\dfrac{28}{2} = 14\\text{ cm}$.',
        'Apply the semicircle area formula: $A = \\dfrac{1}{2} \\times \\dfrac{22}{7} \\times 14^2$.',
        'Compute $\\dfrac{22}{7} \\times 14 \\times 14 = 22 \\times 2 \\times 14 = 616\\text{ cm}^2$ (area of a full circle).',
        'Divide by $2$ for the semicircle: $A = \\dfrac{1}{2} \\times 616 = 308\\text{ cm}^2$.',
      ],
      finalConclusion: 'The area of the semicircle is $308\\text{ cm}^2$.',
      narrationScript:
        'For Question 9, the correct answer is Option B, 308 square centimetres. First, convert the diameter of 28 centimetres to a radius of 14 centimetres. Next, compute one-half times pi r squared, which is one-half times 22 over 7 times 14 squared. This simplifies to 11 times 28, giving 308 square centimetres.',
    },
  },
  {
    id: 10,
    type: 'mcq',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 10,
    indicatorLabel: 'Indicator 10 · Area of a quarter-circle given radius',
    learningObjective: 'Determine the area of a 90-degree circular sector (quarter-circle).',
    difficulty: 'Standard',
    stimulusContext: 'Corner Garden Sector',
    prompt:
      'A quarter-circle decorative tile has a radius of $14\\text{ cm}$. Using $\\pi = \\dfrac{22}{7}$, determine the area of the quarter-circle.',
    narrationPrompt:
      'Question 10. A quarter-circle decorative tile has a radius of 14 centimetres. Using pi equals 22 over 7, determine the area of the quarter-circle.',
    diagram: {
      kind: 'quarter-circle-radius',
      caption: 'Figure 10: Quarter-circle sector with central angle 90 degrees and radius 14 cm.',
    },
    options: [
      { label: 'A', text: '$77\\text{ cm}^2$' },
      { label: 'B', text: '$154\\text{ cm}^2$' },
      { label: 'C', text: '$308\\text{ cm}^2$' },
      { label: 'D', text: '$616\\text{ cm}^2$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $154\\text{ cm}^2$',
      theoreticalFoundation:
        'A quarter-circle is a sector with central angle $90^\\circ$ out of $360^\\circ$, representing $\\frac{90^\\circ}{360^\\circ} = \\frac{1}{4}$ of the full circle’s area.',
      keyConceptReminder:
        'Verify the fraction of the circle: $\\frac{1}{4}$ for a quarter-circle, $\\frac{1}{2}$ for a semicircle.',
      formulaHighlights: ['A_{\\text{quarter}} = \\frac{1}{4}\\pi r^2'],
      systematicSolution: [
        'Identify the radius $r = 14\\text{ cm}$ and $\\pi = \\dfrac{22}{7}$.',
        'Substitute into $A = \\dfrac{1}{4}\\pi r^2$: $A = \\dfrac{1}{4} \\times \\dfrac{22}{7} \\times 14 \\times 14$.',
        'Simplify $\\dfrac{14}{7} = 2$, yielding $A = \\dfrac{1}{4} \\times 22 \\times 2 \\times 14 = \\dfrac{616}{4}$.',
        'Divide $616$ by $4$: $A = 154\\text{ cm}^2$.',
      ],
      finalConclusion: 'The area of the quarter-circle is $154\\text{ cm}^2$.',
      narrationScript:
        'For Question 10, the correct answer is Option B, 154 square centimetres. A quarter-circle has one-fourth the area of a full circle. Multiplying one-fourth by 22 over 7 by 14 squared gives 616 divided by 4, which equals 154 square centimetres.',
    },
  },
  {
    id: 11,
    type: 'mcq',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 11,
    indicatorLabel: 'Indicator 11 · Comparing areas when circle radius doubles',
    learningObjective: 'Analyze the quadratic scaling relationship between the radius and area of similar circles.',
    difficulty: 'Proficient',
    stimulusContext: 'Proportional Scaling Analysis',
    prompt:
      'Pizza A is a circular pizza with a radius of $10\\text{ cm}$. Pizza B has twice the radius of Pizza A. How many times larger is the area of Pizza B compared to the area of Pizza A?',
    narrationPrompt:
      'Question 11. Pizza A is a circular pizza with a radius of 10 centimetres. Pizza B has twice the radius of Pizza A. How many times larger is the area of Pizza B compared to the area of Pizza A?',
    diagram: {
      kind: 'two-pizzas-scale',
      caption: 'Figure 11: Comparison of Pizza A (r = 10 cm) and Pizza B (R = 2r).',
    },
    options: [
      { label: 'A', text: '$2$ times larger' },
      { label: 'B', text: '$4$ times larger' },
      { label: 'C', text: '$6$ times larger' },
      { label: 'D', text: '$8$ times larger' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $4$ times larger',
      theoreticalFoundation:
        'Area is a two-dimensional measurement proportional to the square of the linear scale factor ($k^2$). When the radius is multiplied by $k = 2$, the area scales by $2^2 = 4$.',
      keyConceptReminder:
        'Circumference scales linearly ($k$), area scales quadratically ($k^2$), and volume scales cubically ($k^3$).',
      formulaHighlights: ['\\frac{A_B}{A_A} = \\frac{\\pi (2r)^2}{\\pi r^2} = 4'],
      systematicSolution: [
        'For Pizza A, $r_A = 10\\text{ cm}$, so $A_A = \\pi (10)^2 = 100\\pi\\text{ cm}^2$.',
        'For Pizza B, the radius is doubled: $r_B = 2 \\times 10 = 20\\text{ cm}$.',
        'Compute Pizza B’s area: $A_B = \\pi (20)^2 = 400\\pi\\text{ cm}^2$.',
        'Take the ratio: $\\dfrac{A_B}{A_A} = \\dfrac{400\\pi}{100\\pi} = 4$.',
      ],
      finalConclusion: 'The second pizza’s area is $4$ times larger than the first pizza’s area.',
      narrationScript:
        'For Question 11, the correct answer is Option B, 4 times larger. Because circle area equals pi r squared, doubling the radius multiplies the area by 2 squared, which is 4. Specifically, 100 pi increases to 400 pi, a fourfold increase.',
    },
  },
  {
    id: 12,
    type: 'mcq',
    points: 2,
    topic: 'Circle, Area and Circumference',
    indicatorNumber: 13,
    indicatorLabel: 'Indicator 13 · Area of an annular circular path',
    learningObjective: 'Calculate the area of an annular ring by subtracting the inner circle area from the outer circle area.',
    difficulty: 'Proficient',
    stimulusContext: 'Park Walkway Engineering',
    prompt:
      'A circular pond has a radius of $7\\text{ m}$. A paved circular path is constructed uniformly around the pond, bringing the total outer radius to $10\\text{ m}$. Using $\\pi = 3.14$, determine the area of the path.',
    narrationPrompt:
      'Question 12. A circular pond has a radius of 7 metres. A paved circular path is constructed uniformly around the pond, bringing the total outer radius to 10 metres. Using pi equals 3.14, determine the area of the path.',
    diagram: {
      kind: 'annular-pond-path',
      caption: 'Figure 12: Concentric circular pond (r = 7 m) surrounded by paved path (outer R = 10 m).',
    },
    options: [
      { label: 'A', text: '$160.14\\text{ m}^2$' },
      { label: 'B', text: '$28.26\\text{ m}^2$' },
      { label: 'C', text: '$314.00\\text{ m}^2$' },
      { label: 'D', text: '$153.86\\text{ m}^2$' },
    ],
    correctOption: 'A',
    discussion: {
      correctAnswer: 'Option A: $160.14\\text{ m}^2$',
      theoreticalFoundation:
        'An annular region (ring) bounded by two concentric circles of outer radius $R$ and inner radius $r$ has area equal to the outer circle area minus the inner circle area: $\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$.',
      keyConceptReminder:
        'A common error is computing $\\pi(R - r)^2 = 3.14 \\times 3^2 = 28.26\\text{ m}^2$. Remember that $(R^2 - r^2) \\neq (R - r)^2$.',
      formulaHighlights: ['A_{\\text{ring}} = \\pi(R^2 - r^2)'],
      systematicSolution: [
        'Identify the outer radius $R = 10\\text{ m}$ and inner radius $r = 7\\text{ m}$, with $\\pi = 3.14$.',
        'Factor the ring area formula: $A_{\\text{path}} = \\pi(R^2 - r^2)$.',
        'Substitute $R = 10$ and $r = 7$: $A_{\\text{path}} = 3.14 \\times (10^2 - 7^2) = 3.14 \\times (100 - 49)$.',
        'Multiply: $A_{\\text{path}} = 3.14 \\times 51 = 160.14\\text{ m}^2$.',
      ],
      finalConclusion: 'The area of the paved circular path is $160.14\\text{ m}^2$.',
      narrationScript:
        'For Question 12, the correct answer is Option A, 160.14 square metres. The annular path area equals pi times open bracket R squared minus r squared close bracket. Substituting 10 and 7 gives 3.14 times 100 minus 49, which is 3.14 times 51, equalling 160.14 square metres.',
    },
  },
  {
    id: 13,
    type: 'mcq',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 15,
    indicatorLabel: 'Indicator 15 · Cube side length from volume in litres',
    learningObjective: 'Convert capacity from litres to cubic centimetres and solve for the edge length of a cube.',
    difficulty: 'Proficient',
    stimulusContext: 'Water Storage Tank Calibration',
    prompt:
      'A cube-shaped water storage tank has an internal capacity of $729\\text{ litres}$. Given that $1\\text{ litre} = 1,000\\text{ cm}^3$, determine the internal side length of the tank in centimetres.',
    narrationPrompt:
      'Question 13. A cube-shaped water storage tank has an internal capacity of 729 litres. Given that 1 litre equals 1,000 cubic centimetres, determine the internal side length of the tank in centimetres.',
    diagram: {
      kind: 'cube-tank-litres',
      caption: 'Figure 13: Cube-shaped water tank with volume 729 litres.',
    },
    options: [
      { label: 'A', text: '$9\\text{ cm}$' },
      { label: 'B', text: '$81\\text{ cm}$' },
      { label: 'C', text: '$90\\text{ cm}$' },
      { label: 'D', text: '$270\\text{ cm}$' },
    ],
    correctOption: 'C',
    discussion: {
      correctAnswer: 'Option C: $90\\text{ cm}$',
      theoreticalFoundation:
        'Volume in litres corresponds to cubic decimetres ($1\\text{ L} = 1\\text{ dm}^3 = 1,000\\text{ cm}^3$). Taking the cube root of the volume in cubic centimetres produces the side length in centimetres.',
      keyConceptReminder:
        'Check unit scale: $9\\text{ cm}$ cubed is only $729\\text{ cm}^3$ ($0.729\\text{ L}$), whereas $90\\text{ cm}$ cubed is $729,000\\text{ cm}^3 = 729\\text{ L}$.',
      formulaHighlights: ['1\\text{ L} = 1,000\\text{ cm}^3', 'V = s^3 \\Rightarrow s = \\sqrt[3]{V}'],
      systematicSolution: [
        'Convert the tank’s volume from litres to cubic centimetres: $V = 729 \\times 1,000 = 729,000\\text{ cm}^3$.',
        'Set the cube volume formula equal to $729,000$: $s^3 = 729,000$.',
        'Factor $729,000 = 729 \\times 1,000 = 9^3 \\times 10^3 = (90)^3$.',
        'Take the cube root: $s = \\sqrt[3]{729,000} = 90\\text{ cm}$.',
      ],
      finalConclusion: 'Each internal side of the cube-shaped tank measures $90\\text{ cm}$.',
      narrationScript:
        'For Question 13, the correct answer is Option C, 90 centimetres. First convert 729 litres to cubic centimetres by multiplying by 1,000, which gives 729,000 cubic centimetres. Taking the cube root of 729,000 yields 90 centimetres per side.',
    },
  },
  {
    id: 14,
    type: 'mcq',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 16,
    indicatorLabel: 'Indicator 16 · Remaining volume to fill a partially filled rectangular pool',
    learningObjective: 'Compute the remaining capacity needed to fill a rectangular prism given a percentage fill level.',
    difficulty: 'Standard',
    stimulusContext: 'Aquatic Facility Management',
    prompt:
      'A rectangular swimming pool is $12\\text{ m}$ long, $5\\text{ m}$ wide, and $2\\text{ m}$ deep. It is currently filled to $75\\%$ of its maximum capacity. How many cubic metres of water are needed to fill it completely?',
    narrationPrompt:
      'Question 14. A rectangular swimming pool is 12 metres long, 5 metres wide, and 2 metres deep. It is currently filled to 75 percent of its maximum capacity. How many cubic metres of water are needed to fill it completely?',
    diagram: {
      kind: 'pool-percent-filled',
      caption: 'Figure 14: Rectangular pool (12 m × 5 m × 2 m) currently filled to 75% capacity.',
    },
    options: [
      { label: 'A', text: '$30\\text{ m}^3$' },
      { label: 'B', text: '$45\\text{ m}^3$' },
      { label: 'C', text: '$90\\text{ m}^3$' },
      { label: 'D', text: '$120\\text{ m}^3$' },
    ],
    correctOption: 'A',
    discussion: {
      correctAnswer: 'Option A: $30\\text{ m}^3$',
      theoreticalFoundation:
        'The total capacity of a rectangular prism is $V = l \\times w \\times h$. If $75\\%$ is already filled, the remaining empty fraction is $100\\% - 75\\% = 25\\% = \\frac{1}{4}$ of total capacity.',
      keyConceptReminder:
        'Read the target question carefully: $90\\text{ m}^3$ is the water already in the pool ($75\\%$), while $30\\text{ m}^3$ is the additional water needed ($25\\%$).',
      formulaHighlights: ['V_{\\text{total}} = l \\cdot w \\cdot h', 'V_{\\text{needed}} = (1 - 0.75) V_{\\text{total}}'],
      systematicSolution: [
        'Calculate the maximum capacity of the pool: $V_{\\text{total}} = 12 \\times 5 \\times 2 = 120\\text{ m}^3$.',
        'Determine the unfilled percentage: $100\\% - 75\\% = 25\\% = 0.25$.',
        'Multiply to find the remaining volume: $V_{\\text{needed}} = 0.25 \\times 120 = 30\\text{ m}^3$.',
      ],
      finalConclusion: 'Exactly $30\\text{ m}^3$ of water are needed to fill the pool completely.',
      narrationScript:
        'For Question 14, the correct answer is Option A, 30 cubic metres. The full pool volume is 12 times 5 times 2, which equals 120 cubic metres. Since 75 percent is filled, 25 percent remains empty. One-fourth of 120 is 30 cubic metres.',
    },
  },
  {
    id: 15,
    type: 'mcq',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 17,
    indicatorLabel: 'Indicator 17 · Volume of a right circular cylinder',
    learningObjective: 'Compute the volume of a cylinder given its radius and height using π = 22/7.',
    difficulty: 'Standard',
    stimulusContext: 'Cylindrical Container Design',
    prompt:
      'A right circular cylinder has a base radius of $7\\text{ cm}$ and a height of $15\\text{ cm}$. Using $\\pi = \\dfrac{22}{7}$, determine its volume.',
    narrationPrompt:
      'Question 15. A right circular cylinder has a base radius of 7 centimetres and a height of 15 centimetres. Using pi equals 22 over 7, determine its volume.',
    diagram: {
      kind: 'cylinder-basic',
      caption: 'Figure 15: Cylinder with radius r = 7 cm and height h = 15 cm.',
    },
    options: [
      { label: 'A', text: '$770\\text{ cm}^3$' },
      { label: 'B', text: '$1,540\\text{ cm}^3$' },
      { label: 'C', text: '$2,310\\text{ cm}^3$' },
      { label: 'D', text: '$4,620\\text{ cm}^3$' },
    ],
    correctOption: 'C',
    discussion: {
      correctAnswer: 'Option C: $2,310\\text{ cm}^3$',
      theoreticalFoundation:
        'A cylinder is a uniform circular prism whose volume equals the area of its circular base ($\\pi r^2$) multiplied by its perpendicular height ($h$).',
      keyConceptReminder:
        'Remember to square the radius ($7^2 = 49$) before multiplying by height; forgetting to square $r$ produces $330\\text{ cm}^3$, and dividing by $3$ gives the cone volume ($770\\text{ cm}^3$).',
      formulaHighlights: ['V = \\pi r^2 h'],
      systematicSolution: [
        'Identify $r = 7\\text{ cm}$, $h = 15\\text{ cm}$, and $\\pi = \\dfrac{22}{7}$.',
        'Calculate the base area first: $A_{\\text{base}} = \\dfrac{22}{7} \\times 7^2 = 22 \\times 7 = 154\\text{ cm}^2$.',
        'Multiply the base area by the height: $V = 154 \\times 15 = 2,310\\text{ cm}^3$.',
      ],
      finalConclusion: 'The volume of the cylinder is $2,310\\text{ cm}^3$.',
      narrationScript:
        'For Question 15, the correct answer is Option C, 2,310 cubic centimetres. Using V equals pi r squared h, the base area is 22 over 7 times 7 squared, which is 154 square centimetres. Multiplying 154 by the height of 15 centimetres yields 2,310 cubic centimetres.',
    },
  },
  {
    id: 16,
    type: 'mcq',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 20,
    indicatorLabel: 'Indicator 20 · Volume relationship between cone and cylinder with equal r and h',
    learningObjective: 'Use the 1:3 volume ratio between a cone and a cylinder of identical base radius and height.',
    difficulty: 'Standard',
    stimulusContext: 'Geometric Solids Equivalence',
    prompt:
      'A cone and a cylinder have identical base radii and identical heights. If the volume of the cylinder is $924\\text{ cm}^3$, what is the volume of the cone?',
    narrationPrompt:
      'Question 16. A cone and a cylinder have identical base radii and identical heights. If the volume of the cylinder is 924 cubic centimetres, what is the volume of the cone?',
    diagram: {
      kind: 'cone-cylinder-pair',
      caption: 'Figure 16: Cone and cylinder sharing equal base radius r and equal height h.',
    },
    options: [
      { label: 'A', text: '$231\\text{ cm}^3$' },
      { label: 'B', text: '$308\\text{ cm}^3$' },
      { label: 'C', text: '$462\\text{ cm}^3$' },
      { label: 'D', text: '$2,772\\text{ cm}^3$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $308\\text{ cm}^3$',
      theoreticalFoundation:
        'A cone occupies exactly one-third the volume of a cylinder sharing the same base radius and perpendicular height.',
      keyConceptReminder:
        '$V_{\\text{cone}} = \\frac{1}{3} V_{\\text{cylinder}}$ whenever $r_{\\text{cone}} = r_{\\text{cylinder}}$ and $h_{\\text{cone}} = h_{\\text{cylinder}}$.',
      formulaHighlights: ['V_{\\text{cylinder}} = \\pi r^2 h', 'V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}V_{\\text{cylinder}}'],
      systematicSolution: [
        'Since both solids share the same radius $r$ and height $h$, $V_{\\text{cone}} = \\dfrac{1}{3} V_{\\text{cylinder}}$.',
        'Substitute $V_{\\text{cylinder}} = 924\\text{ cm}^3$: $V_{\\text{cone}} = \\dfrac{924}{3}$.',
        'Divide: $V_{\\text{cone}} = 308\\text{ cm}^3$.',
      ],
      finalConclusion: 'The volume of the cone is $308\\text{ cm}^3$.',
      narrationScript:
        'For Question 16, the correct answer is Option B, 308 cubic centimetres. A cone has exactly one-third the volume of a cylinder with the same base radius and height. Dividing 924 by 3 gives 308 cubic centimetres.',
    },
  },
  {
    id: 17,
    type: 'mcq',
    points: 2,
    topic: 'Volume and Surface Area',
    indicatorNumber: 22,
    indicatorLabel: 'Indicator 22 · Total surface area of a cube from its volume',
    learningObjective: 'Infer the edge length of a cube from its volume and compute its total surface area.',
    difficulty: 'Proficient',
    stimulusContext: 'Packaging Material Optimization',
    prompt:
      'A cube-shaped storage box has a volume of $1,000\\text{ cm}^3$. Determine the total surface area of the cube.',
    narrationPrompt:
      'Question 17. A cube-shaped storage box has a volume of 1,000 cubic centimetres. Determine the total surface area of the cube.',
    diagram: {
      kind: 'cube-volume-sa',
      caption: 'Figure 17: Cube with total volume 1,000 cm³.',
    },
    options: [
      { label: 'A', text: '$100\\text{ cm}^2$' },
      { label: 'B', text: '$400\\text{ cm}^2$' },
      { label: 'C', text: '$600\\text{ cm}^2$' },
      { label: 'D', text: '$1,000\\text{ cm}^2$' },
    ],
    correctOption: 'C',
    discussion: {
      correctAnswer: 'Option C: $600\\text{ cm}^2$',
      theoreticalFoundation:
        'A cube has 6 congruent square faces. Once the edge length $s$ is determined from $V = s^3$, each face has area $s^2$, so the total surface area is $6s^2$.',
      keyConceptReminder:
        'Notice that $400\\text{ cm}^2$ is only the lateral surface area (4 faces), whereas total surface area includes all 6 faces.',
      formulaHighlights: ['s = \\sqrt[3]{V}', 'SA_{\\text{cube}} = 6s^2'],
      systematicSolution: [
        'Use the volume formula $V = s^3 = 1,000\\text{ cm}^3$ to find the edge length.',
        'Take the cube root: $s = \\sqrt[3]{1,000} = 10\\text{ cm}$.',
        'Calculate the area of one square face: $s^2 = 10^2 = 100\\text{ cm}^2$.',
        'Multiply by 6 faces: $SA = 6 \\times 100 = 600\\text{ cm}^2$.',
      ],
      finalConclusion: 'The total surface area of the cube is $600\\text{ cm}^2$.',
      narrationScript:
        'For Question 17, the correct answer is Option C, 600 square centimetres. From a volume of 1,000 cubic centimetres, the cube root gives a side length of 10 centimetres. Each square face has area 100 square centimetres, and across 6 faces the total surface area is 600 square centimetres.',
    },
  },
  {
    id: 18,
    type: 'mcq',
    points: 2,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 26,
    indicatorLabel: 'Indicator 26 · Volume scaling factor when cube side length doubles',
    learningObjective: 'Analyze cubic volume scaling when all linear dimensions of a 3D solid are doubled.',
    difficulty: 'Proficient',
    stimulusContext: '3D Scaling Law',
    prompt:
      'Cube A has a side length of $6\\text{ cm}$. Cube B has twice the side length of Cube A. How many times greater is the volume of Cube B than the volume of Cube A?',
    narrationPrompt:
      'Question 18. Cube A has a side length of 6 centimetres. Cube B has twice the side length of Cube A. How many times greater is the volume of Cube B than the volume of Cube A?',
    diagram: {
      kind: 'two-cubes-scale',
      caption: 'Figure 18: Cube A (s = 6 cm) and Cube B (S = 12 cm).',
    },
    options: [
      { label: 'A', text: '$2$ times greater' },
      { label: 'B', text: '$4$ times greater' },
      { label: 'C', text: '$6$ times greater' },
      { label: 'D', text: '$8$ times greater' },
    ],
    correctOption: 'D',
    discussion: {
      correctAnswer: 'Option D: $8$ times greater',
      theoreticalFoundation:
        'Volume depends on three perpendicular dimensions (length, width, and height). When every linear edge is multiplied by a scale factor $k = 2$, the volume scales by $k^3 = 2^3 = 8$.',
      keyConceptReminder:
        'Check numerically: $6^3 = 216\\text{ cm}^3$ and $12^3 = 1,728\\text{ cm}^3$, and $1,728 \\div 216 = 8$.',
      formulaHighlights: ['\\frac{V_B}{V_A} = \\frac{(2s)^3}{s^3} = 2^3 = 8'],
      systematicSolution: [
        'Compute the volume of Cube A: $V_A = 6^3 = 216\\text{ cm}^3$.',
        'Determine the side length of Cube B: $s_B = 2 \\times 6 = 12\\text{ cm}$.',
        'Compute the volume of Cube B: $V_B = 12^3 = 1,728\\text{ cm}^3$.',
        'Divide $V_B$ by $V_A$: $\\dfrac{1,728}{216} = 8$.',
      ],
      finalConclusion: 'The volume of the second cube is $8$ times greater than the volume of the first cube.',
      narrationScript:
        'For Question 18, the correct answer is Option D, 8 times greater. Because volume grows with the cube of the side length, doubling the side length multiplies the volume by 2 cubed, which is 8. Specifically, 6 cubed is 216, while 12 cubed is 1,728, which is 8 times 216.',
    },
  },
  {
    id: 19,
    type: 'mcq',
    points: 2,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 20,
    indicatorLabel: 'Additional Variation · Combined radius scaling and cone-cylinder volume ratio',
    learningObjective: 'Compare volumes of a cylinder and cone when both shape factor (1/3) and radius scaling (2×) act simultaneously.',
    difficulty: 'Advanced',
    stimulusContext: 'Laboratory Vessel Calibration',
    prompt:
      'A cylindrical vessel has a volume of $600\\text{ cm}^3$. A conical vessel has the exact same height as the cylinder, but its base radius is twice the base radius of the cylinder. What is the volume of the conical vessel?',
    narrationPrompt:
      'Question 19. A cylindrical vessel has a volume of 600 cubic centimetres. A conical vessel has the exact same height as the cylinder, but its base radius is twice the base radius of the cylinder. What is the volume of the conical vessel?',
    diagram: {
      kind: 'cone-double-radius',
      caption: 'Figure 19: Cylinder (radius r, height h) compared to cone (radius 2r, height h).',
    },
    options: [
      { label: 'A', text: '$200\\text{ cm}^3$' },
      { label: 'B', text: '$400\\text{ cm}^3$' },
      { label: 'C', text: '$800\\text{ cm}^3$' },
      { label: 'D', text: '$1,200\\text{ cm}^3$' },
    ],
    correctOption: 'C',
    discussion: {
      correctAnswer: 'Option C: $800\\text{ cm}^3$',
      theoreticalFoundation:
        'This problem combines two independent geometric factors: changing from a cylinder to a cone multiplies volume by $\\frac{1}{3}$, while doubling the radius multiplies the circular base area by $2^2 = 4$. The combined multiplier is $\\frac{1}{3} \\times 4 = \\frac{4}{3}$.',
      keyConceptReminder:
        'Avoid assuming the cone must be smaller than the cylinder; because its radius is doubled, its base area is four times larger, making the cone larger than the original cylinder.',
      formulaHighlights: ['V_{\\text{cyl}} = \\pi r^2 h = 600', 'V_{\\text{cone}} = \\frac{1}{3}\\pi (2r)^2 h = \\frac{4}{3}\\pi r^2 h'],
      systematicSolution: [
        'Write the cylinder’s volume algebraically: $V_{\\text{cyl}} = \\pi r^2 h = 600\\text{ cm}^3$.',
        'Express the cone’s volume with radius $2r$ and height $h$: $V_{\\text{cone}} = \\dfrac{1}{3}\\pi (2r)^2 h$.',
        'Expand $(2r)^2 = 4r^2$: $V_{\\text{cone}} = \\dfrac{4}{3}(\\pi r^2 h)$.',
        'Substitute $\\pi r^2 h = 600$: $V_{\\text{cone}} = \\dfrac{4}{3} \\times 600 = 800\\text{ cm}^3$.',
      ],
      finalConclusion: 'The volume of the conical vessel is $800\\text{ cm}^3$.',
      narrationScript:
        'For Question 19, the correct answer is Option C, 800 cubic centimetres. The cylinder volume pi r squared h equals 600. For the cone with radius 2r and height h, the volume is one-third pi times 4 r squared h, which is four-thirds of the cylinder volume. Four-thirds times 600 equals 800 cubic centimetres.',
    },
  },
  {
    id: 20,
    type: 'mcq',
    points: 2,
    topic: 'Mixed Analysis and Problem Solving',
    indicatorNumber: 5,
    indicatorLabel: 'Additional Variation · Inscribed square inside a circle',
    learningObjective: 'Synthesize square-diagonal geometry with circle area to compute the shaded region between a circle and an inscribed square.',
    difficulty: 'Advanced',
    stimulusContext: 'Geometric Emblem Design',
    prompt:
      'A square metal emblem is inscribed inside a circle so that all four vertices touch the circle’s boundary. The diagonal of the square is $14\\text{ cm}$. Using $\\pi = \\dfrac{22}{7}$, what is the area of the circular region outside the square?',
    narrationPrompt:
      'Question 20. A square metal emblem is inscribed inside a circle so that all four vertices touch the circle boundary. The diagonal of the square is 14 centimetres. Using pi equals 22 over 7, what is the area of the circular region outside the square?',
    diagram: {
      kind: 'inscribed-square-circle',
      caption: 'Figure 20: Square with diagonal 14 cm inscribed inside a circle.',
    },
    options: [
      { label: 'A', text: '$44\\text{ cm}^2$' },
      { label: 'B', text: '$56\\text{ cm}^2$' },
      { label: 'C', text: '$98\\text{ cm}^2$' },
      { label: 'D', text: '$154\\text{ cm}^2$' },
    ],
    correctOption: 'B',
    discussion: {
      correctAnswer: 'Option B: $56\\text{ cm}^2$',
      theoreticalFoundation:
        'When a square is inscribed inside a circle, the diagonal of the square passes through the center and equals the diameter of the circle ($d = 14\\text{ cm}$, so $r = 7\\text{ cm}$). Subtracting the square’s area ($d^2/2$) from the circle’s area ($\\pi r^2$) yields the four exterior crescent segments.',
      keyConceptReminder:
        'Inscribed square diagonal = Circle diameter ($d = 2r$).',
      formulaHighlights: ['A_{\\text{circle}} = \\pi r^2', 'A_{\\text{square}} = \\frac{d^2}{2}', 'A_{\\text{outside}} = A_{\\text{circle}} - A_{\\text{square}}'],
      systematicSolution: [
        'The square’s diagonal equals the circle’s diameter: $d = 14\\text{ cm}$, so the circle’s radius is $r = \\dfrac{14}{2} = 7\\text{ cm}$.',
        'Calculate the circle’s area: $A_{\\text{circle}} = \\dfrac{22}{7} \\times 7^2 = 154\\text{ cm}^2$.',
        'Calculate the inscribed square’s area using $A = \\dfrac{d^2}{2}$: $A_{\\text{square}} = \\dfrac{14^2}{2} = \\dfrac{196}{2} = 98\\text{ cm}^2$.',
        'Subtract to find the exterior area: $A_{\\text{outside}} = 154 - 98 = 56\\text{ cm}^2$.',
      ],
      finalConclusion: 'The area of the circular region outside the square is $56\\text{ cm}^2$.',
      narrationScript:
        'For Question 20, the correct answer is Option B, 56 square centimetres. Because the square is inscribed, its diagonal of 14 centimetres is the circle diameter, so the radius is 7 centimetres. The circle area is 22 over 7 times 7 squared, giving 154. The square area is 14 squared over 2, giving 98. Subtracting 98 from 154 leaves 56 square centimetres.',
    },
  },
];
