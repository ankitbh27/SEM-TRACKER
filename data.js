// NIELIT Deemed to be University — B.Tech 2nd Semester / Even Semester Data
// Extracted from official Syllabus, Mid-Term (March 2026), and End-Term (2025-26) PDFs

window.SEMESTER_DATA = {
  subjects: [
    {
      id: 'DCSE250079',
      code: 'DCSE250079',
      name: 'Fundamentals of Programming in Python',
      ltp: { l: 2, t: 0, p: 4, cr: 4 },
      hasLab: true,
      modules: [
        {
          id: 'py-m1',
          title: 'Module 1: Python Basics & Flowcharts',
          topics: 'Python Introduction, Technical Strength, Interpreter & execution, Comments, Literals, Constants, Built-in Data types, Numbers, Strings (Slicing, Indexing, Concatenation), Console I/O, Flow Chart Symbols, Basic algorithms/flowcharts.'
        },
        {
          id: 'py-m2',
          title: 'Module 2: Control Flow & Data Structures',
          topics: 'Assignment, expressions, Arithmetic, Relational, Logical, Bitwise operators & precedence, if/if-else/if-elif-else, range(), while, for, break, continue, pass, assert, Lists, tuples, dictionaries, mutability, max, min, mean, linear search, frequency count.'
        },
        {
          id: 'py-m3',
          title: 'Module 3: Functions & Recursion',
          topics: 'Top-down approach, Modular programming, Function parameters, Local/global variables, return, DocStrings, Default/keyword/VarArgs arguments, input(), eval(), print(), Recursion.'
        },
        {
          id: 'py-m4',
          title: 'Module 4: String, Numeric & Date/Time Functions',
          topics: 'String methods (count, find, rfind, capitalize, title, lower, upper, swapcase, islower, isupper, istitle, replace, strip, split, partition, join, etc.), Slicing, Membership, Pattern Matching, Numeric functions (eval, max, min, pow, round, int, random, ceil, floor, sqrt), Date & Time.'
        },
        {
          id: 'py-m5',
          title: 'Module 5: File Handling & CLI',
          topics: 'File opening modes and closing, Reading/writing files, open(), close(), read(), readline(), readlines(), write(), writelines(), tell(), seek(), Command Line arguments.'
        }
      ],
      references: [
        'Python Network Programming Cookbook — Pradeeban Kathiravelu, Dr. M. O. Faruque Sarkar (PACKT)',
        'Head First Python — Paul Berry (O\'Reilly)',
        'Dive into Python — Mark Pilgrim (APress)',
        'Beginning Programming with Python Dummies — John Paul Meuller'
      ],
      pyqs: {
        midTerm: [
          'Q1. Explain the dynamically typed nature of Python with an example. (2M)',
          'Q2. Explain comments in Python with example. (2M)',
          'Q3. Write a program to swap values of two variables entered by user. (2M)',
          'Q4. Draw a flowchart to check whether a given number is positive or negative. (2M)',
          'Q5. Write a Python program to print all the odd numbers between m and n where m and n are user defined. (3M)',
          'Q6. What will be the values of expressions: 11//3, int(11//3), -11//3, int(-11/3) and (6+2)*3**2-5. (3M)',
          'Q7. Write a Python program to calculate the area and perimeter of a rectangle after accepting length and breadth. (3M)',
          'Q8. What is a Python Interpreter? Explain step-by-step process of Python program execution with diagram. (4M)',
          'Q9. Write a Python program to accept marks of a student and display grade (A>=85, B>=75, C>=65, D>=50, Fail<50). (4M)',
          'Q10. Explain the working of a while loop with flowchart. Write a Python program to print numbers 1 to 10 and find their sum. (4M)'
        ],
        endTerm: [
          'Part A-1. Construct a flowchart to find whether a number is even or odd. (2M)',
          'Part A-2. Design a Python program to find area of a triangle using Heron\'s formula. (2M)',
          'Part A-3. Design a Python program to check whether a year is a leap year or not. (2M)',
          'Part A-4. Develop a Python program to find mean of elements in a list. (2M)',
          'Part A-5. Develop a program to append data to a file and display it. (2M)',
          'Part B-6. Explain bitwise operators with examples (6M) & check divisibility by 5 and 7 (4M).',
          'Part B-7. Purpose of if-elif-else (4M) & largest among three numbers using nested if-else (6M).',
          'Part B-8. Types of function arguments (5M) & print all prime numbers up to n using function (5M).',
          'Part B-9. Explain list, tuple and dictionary (6M) & max/min elements in a list (4M).',
          'Part B-10. Explain list slicing and indexing (6M) & remove duplicate elements from list (4M).',
          'Part B-11. Explain recursion (6M) & generate Fibonacci series using recursion (4M).',
          'Part B-12. Explain file write functions (5M) & count words and lines in a file (5M).',
          'Part C-13. Mutability & dictionary keys (4M); break, continue and assert statements (6M).',
          'Part C-14. Differentiate between recursion and iteration with proper example. (10M)',
          'Part C-15. Compare how elements are accessed in list, tuples and dictionaries. (10M)',
          'Part C-16. Debug sum of digits while-loop with assert (5M) & reverse string / palindrome without built-in (5M).',
          'Part C-17. Modular vs monolithic coding & eval()/input() security (6M); Armstrong number function (4M).',
          'Part C-18. Compare file modes (5M) & copy content from one file to another (5M).'
        ]
      }
    },
    {
      id: 'DASH250039',
      code: 'DASH250039',
      name: 'Engineering Mathematics II',
      ltp: { l: 3, t: 1, p: 0, cr: 4 },
      hasLab: false,
      modules: [
        { id: 'em-m1', title: 'Module 1: Sequences and Series (8 hrs)', topics: 'Limit of a sequence, monotone & Cauchy sequences, convergent sequences, Infinite series, positive series, convergence/divergence tests, integral test, alternating series, Leibnitz test.' },
        { id: 'em-m2', title: 'Module 2: Fourier Series (8 hrs)', topics: 'Fourier Series of Periodic functions (Euler\'s Formulas & Dirichlet\'s conditions), Even and odd function expansions (Half range sine/cosine series), Change of interval techniques.' },
        { id: 'em-m3', title: 'Module 3: Laplace Transformation (6 hrs)', topics: 'Laplace Transform of standard functions, First & Second shifting theorems, Unit step & Dirac delta functions, multiplication/division by t, derivatives, integrals.' },
        { id: 'em-m4', title: 'Module 4: Inverse Laplace & Applications (10 hrs)', topics: 'Inverse Laplace transform by partial fractions and shifting theorem, convolution theorem (without proof), solving Initial value problems of first order.' },
        { id: 'em-m5', title: 'Module 5: Fourier Transformation (8 hrs)', topics: 'Introduction to Fourier Transform, Linearity, Time & frequency shifting, Differentiation & integration in time domain, Fourier Integral theorem, Convolution theorem.' }
      ],
      references: [
        'Bali N.P and Manish Goyal — A Text Book of Engineering Mathematics (Laxmi Publications, 2011)',
        'Erwin Kreyszig — Advanced Engineering Mathematics (John Wiley & Sons, 9th Ed, 2011)',
        'Ramana B.V. — Higher Engineering Mathematics (Tata McGraw-Hill, 2010)'
      ],
      pyqs: {
        midTerm: [
          'Q1. Examine convergence of sum(1 / (1 + 1/n)^(n^2)) by Cauchy\'s Root Test. (2M)',
          'Q2. Define p-series test. (2M)',
          'Q3. Represent f(t) = t (0<t<=pi/2), pi/2 (pi/2<t<=pi) by a Fourier sine series. (2M)',
          'Q4. Find the Fourier series representing f(x) = x, 0 < x < 2pi. (2M)',
          'Q5. Test convergence of 1/sqrt(1+sqrt(2)) + 1/sqrt(2+sqrt(3)) + ... by comparison test. (3M)',
          'Q6. Discuss convergence of sum(sqrt(n)/sqrt(n^2+1) * x^n) (x>0) by D\'Alembert Ratio test. (3M)',
          'Q7. Find Fourier series expansion of f(x) = x^2 in (-pi, pi). Deduce sum of 1/1^2 - 1/2^2 + 1/3^2 - ... (3M)',
          'Q8. Test convergence of sqrt(1/4) + sqrt(2/6) + sqrt(3/8) + ... by Cauchy\'s fundamental test. (4M)',
          'Q9. Test convergence by Raabe\'s test: x/(1.2) + x^2/(3.4) + x^3/(5.6) + ... (4M)',
          'Q10. Given f(x) = x + x^2 for -pi < x < pi, find Fourier expression and deduce pi^2/6 = 1 + 1/2^2 + 1/3^2 + ... (4M)'
        ],
        endTerm: [
          'Part A-1. Integral Test: assess convergence of p-series for p=1 and p=2. (2M)',
          'Part A-2. Construct Fourier series of f(x) = x over [-pi, pi] and evaluate at x = pi/2. (2M)',
          'Part A-3. First shifting theorem: evaluate L{e^(3t) * t^2}. (2M)',
          'Part A-4. Partial fractions: evaluate L^-1{(2s+3)/(s^2+3s+2)}. (2M)',
          'Part A-5. Linearity of Fourier transform: evaluate F{3e^(-2|t|) + 2e^(-|t|)}. (2M)',
          'Part B-6. Convergent & Cauchy sequence; Leibnitz\'s test on 1 - 1/2 + 1/3 - 1/4 + ... (10M)',
          'Part B-7. Dirichlet\'s conditions & Euler\'s formulae; Fourier series of f(x) = x^2 in (-pi, pi). (10M)',
          'Part B-8. Laplace transforms of t*sin(3t), t^2*cos(at), and L(3 + sin 2t + 5 cos 3t). (10M)',
          'Part B-9. Inverse Laplace of (3s+7)/(s^2-2s-3) & Convolution Theorem for 1/((s^2+a^2)^2). (10M)',
          'Part B-10. State Fourier Integral Theorem, derive Fourier transform pair, linearity & time-shifting. (10M)',
          'Part B-11. L{f(t)}, L{f\'(t)}, L{d^2/dt^2(t sin t)} and L(sin 3t cos t). (10M)',
          'Part B-12. Half range Fourier Cosine series for f(x) = x sin x in (0, pi), put x = pi/2. (10M)'
        ]
      }
    },
    {
      id: 'DOEE250059',
      code: 'DOEE250059',
      name: 'Digital Electronics',
      ltp: { l: 3, t: 0, p: 2, cr: 4 },
      hasLab: true,
      modules: [
        { id: 'de-m1', title: 'Module 1: Number Systems & Logic Gates', topics: 'Binary, octal, decimal, hexadecimal conversions, Binary arithmetic, BCD, Excess-3, Gray codes, 1\'s and 2\'s complement, Logic gates (AND, OR, NOT, NAND, NOR, XOR, XNOR), Universal gates.' },
        { id: 'de-m2', title: 'Module 2: Boolean Algebra & Simplification', topics: 'Boolean laws & theorems, DeMorgan\'s theorems, SOP and POS forms, Canonical forms, Karnaugh Map (2, 3, 4 variables), Quine-McCluskey method, gate minimization.' },
        { id: 'de-m3', title: 'Module 3: Combinational Logic Circuits', topics: 'Half/Full adder, ripple carry, carry look-ahead adder, Half/Full subtractors, Comparators, MUX, DEMUX, Encoders, Decoders, BCD to 7-segment decoder.' },
        { id: 'de-m4', title: 'Module 4: Sequential Logic Circuits', topics: 'Latches & Flip-flops (SR, D, T, JK, Master-Slave), Characteristic/excitation tables, Counters (Asynchronous & Synchronous, Up/Down, mod-N), Shift registers (SISO, SIPO, PISO, PIPO, Ring, Johnson), Mealy & Moore FSMs.' },
        { id: 'de-m5', title: 'Module 5: Memory & Logic Families', topics: 'RAM, ROM, PROM, EPROM, EEPROM, Memory decoding, PLA, PAL, CPLD, FPGA, Logic families (TTL, CMOS), propagation delay, power dissipation, noise margin, fan-out, fan-in.' }
      ],
      references: [
        'M. Morris Mano, Michael D. Ciletti — Digital Design (Pearson Education)',
        'R.P. Jain — Modern Digital Electronics (McGraw-Hill Education)',
        'Thomas L. Floyd — Digital Fundamentals (Pearson Education)',
        'John F. Wakerly — Digital Design: Principles and Practices (Pearson)',
        'Tokheim — Digital Electronics: Principles and Applications (McGraw-Hill)'
      ],
      pyqs: {
        midTerm: [
          'Q1. Identify base of number system N=[4,3,2,1,0], max number is 4; relationship between base and max number. (2M)',
          'Q2. Convert decimal number 117.23 into octal number system. (2M)',
          'Q3. Find binary representation of octal number 135. (2M)',
          'Q4. Write formula for r\'s complement for number N having n digits and base r. (2M)',
          'Q5. Using 10\'s complement subtract 3250 from 72532. (3M)',
          'Q6. Explain Basic Gates (AND, OR, NOT) with neat diagram and truth tables. (3M)',
          'Q7. What decimal number does signed magnitude binary number N=10011 represent? (3M)',
          'Q8. Find decimal equivalent of hexadecimal number [325A.BCD]. (4M)',
          'Q9. Find binary equivalent of hexadecimal number [B4]. (4M)',
          'Q10. Perform multiplication of two hexadecimal numbers 47 and 2C. (4M)'
        ],
        endTerm: [
          'Part A-1. Design a logic circuit using NAND gates only for F = A + BC. (2M)',
          'Part A-2. Design a 2-bit magnitude comparator. (2M)',
          'Part A-3. Draw logic diagram for F(w,x,y,z) = w + yz + wxy. (2M)',
          'Part A-4. Compare combinational and sequential circuits with suitable examples. (2M)',
          'Part A-5. Write advantages of CMOS over TTL logic families. (2M)',
          'Part B-6. Explain number systems & conversions (5M); Convert (1101010)_2 to decimal and hex (5M).',
          'Part B-7. Simplify & implement with two-level NAND: F(A,B,C,D)=A\'B\'C+A\'BC+ABC (5M); Simplify F=AB+A\'B+AB\' (5M).',
          'Part B-8. Simplify & implement with two-level NOR: F(w,x,y,z)=wx\'+y\'z\'+wyz\' (5M); De Morgan\'s Theorem (5M).',
          'Part B-9. Explain Half Adder and Full Adder with truth tables and logic diagrams. (10M)',
          'Part B-11. Implement Full Adder circuit using 4*1 Multiplexer. (10M)',
          'Part B-12. Explain Encoder and Decoder; construct truth table of 3-to-8 Decoder. (10M)',
          'Part C-13. Minimize F(A,B,C,D) = S(0,2,5,7,8,10,13,15) using K-map. (10M)',
          'Part C-14. Design a synchronous counter using JK Flip-Flops. (10M)',
          'Part C-15. Design Binary to Gray code converter. (10M)',
          'Part C-16. Explain D Flip-Flop and T Flip-Flop in detail with characteristic equations & truth tables. (10M)',
          'Part C-17. Explain architecture and working of PLA, PAL, and FPGA in detail. (10M)',
          'Part C-18. Explain latches and flip-flops and highlight key differences. (10M)'
        ]
      }
    },
    {
      id: 'DCSA250016',
      code: 'DCSA250016',
      name: 'Computer Aided Graphics Design',
      ltp: { l: 1, t: 1, p: 4, cr: 4 },
      hasLab: true,
      modules: [
        { id: 'cg-m1', title: 'Module 1: Basics of Computer Graphics', topics: 'Introduction, Applications, Pixel and Resolution Concepts, Raster vs Vector Graphics, Coordinate Systems, Line and Circle Drawing Algorithms (DDA, Bresenham).' },
        { id: 'cg-m2', title: 'Module 2: 2D Transformations and Viewing', topics: 'Translation, Rotation, Scaling, Reflection, Shearing, Homogeneous Coordinates, Matrix Representation, Composite Transformations, Cohen-Sutherland & Liang-Barsky Line Clipping.' },
        { id: 'cg-m3', title: 'Module 3: 3D Graphics and Modeling', topics: '3D Coordinate Systems, 3D Transformations, Perspective & Parallel Projection, Hidden Surface Removal, Basics of 3D Modeling & Visualization (Blender/AutoCAD).' },
        { id: 'cg-m4', title: 'Module 4: Graphic Design Tools & Techniques', topics: 'Adobe Illustrator/CorelDRAW/Inkscape, Vector Graphics Tools (Pen, Shape, Path Editing), Typography, Colors, Layers, Effects, Designing Logos, Brochures, Posters.' },
        { id: 'cg-m5', title: 'Module 5: CAD & Real-World Applications', topics: 'AutoCAD or equivalent, Drawing 2D and 3D Objects, Layers & Blocks, Dimensioning & Annotation, Rendering & Exporting Drawings.' }
      ],
      references: [
        'Donald Hearn and M. Pauline Baker — Computer Graphics with OpenGL (Pearson Education)',
        'D. F. Rogers and J. A. Adams — Mathematical Elements for Computer Graphics (McGraw-Hill)',
        'Sham Tickoo — Learning AutoCAD: A Project-Based Tutorial (CADCIM Technologies)',
        'Adobe Creative Team — Adobe Illustrator Classroom in a Book (Adobe Press)',
        'Blender Foundation — Blender Basics: Classroom Tutorial Book'
      ],
      pyqs: {
        midTerm: [
          'Q1. Define Computer Graphics and mention two applications of graphics. (2M)',
          'Q2. Differentiate between Raster Graphics and Vector Graphics. (2M)',
          'Q3. What is a Pixel? Explain the concept of Resolution. (2M)',
          'Q4. Explain Translation transformation. (2M)',
          'Q5. Write the steps of the DDA line drawing algorithm. (3M)',
          'Q6. Explain the Bresenham Line Drawing Algorithm. (3M)',
          'Q7. Describe Scaling transformation with a suitable example. (3M)',
          'Q8. Write the Program of the Circle Drawing Algorithm (Midpoint / Bresenham). (4M)',
          'Q9. Compare Windowing and Clipping techniques used in Computer Graphics. (4M)',
          'Q10. Explain Working Principle of Flat Panel Displays - LCD and diagram. (4M)'
        ],
        endTerm: [
          'Part A-1. Differentiate raster graphics and vector graphics. (2M)',
          'Part A-2. What is pixel & resolution? (2M)',
          'Part A-3. State any two applications of computer graphics. (2M)',
          'Part A-4. What is translation in 2D transformation? (2M)',
          'Part A-5. Discuss categories of CAD soft tools. (2M)',
          'Part B-6. Explain raster scan and random scan systems. (10M)',
          'Part B-7. Explain DDA line drawing algorithm with an example. (10M)',
          'Part B-8. Explain concatenated transformations with an example. (10M)',
          'Part B-9. Explain Cohen-Sutherland line clipping algorithm. (10M)',
          'Part B-10. Explain 3D coordinate system and transformations. (10M)',
          'Part B-11. Explain hidden surface removal techniques. (10M)',
          'Part B-12. Write short notes on 3D modeling tools. (10M)',
          'Part C-13. Use DDA algorithm to draw a line from (2,3) to (10,7). (10M)',
          'Part C-17. Using Bresenham\'s circle algorithm, draw a circle with radius = 5 and center at (0,0). (10M)',
          'Part C-18. Use Cohen-Sutherland line clipping on AB=(-4,-1)-(3,6) & CD=(-2,-2)-(3,7/2) against W(0,0)-(4,3). (10M)'
        ]
      }
    },
    {
      id: 'DASH250030',
      code: 'DASH250030',
      name: 'Economics for Engineers',
      ltp: { l: 1, t: 1, p: 0, cr: 2 },
      hasLab: false,
      modules: [
        { id: 'ec-m1', title: 'Module 1: Basic Economic Concepts (6 hrs)', topics: 'Micro vs Macro, Utility, Demand & Supply Analysis, Elasticity of Demand & Supply, Equilibrium, Law of Diminishing Returns, Opportunity Cost.' },
        { id: 'ec-m2', title: 'Module 2: Cost and Production Analysis (6 hrs)', topics: 'Fixed, Variable, Marginal, Average, Total Costs, Cost-Output Relationship, Break-even Analysis, Law of Variable Proportions, Returns to Scale, CVP Analysis.' },
        { id: 'ec-m3', title: 'Module 3: Market Structures and Pricing (6 hrs)', topics: 'Perfect Competition, Monopoly, Oligopoly, Monopolistic Competition, Pricing Strategies, Price Discrimination, Government Policies.' },
        { id: 'ec-m4', title: 'Module 4: Engineering Economics (6 hrs)', topics: 'Time Value of Money, Present & Future Worth, Net Present Value (NPV), Internal Rate of Return (IRR), Payback Period, Depreciation & Inflation.' },
        { id: 'ec-m5', title: 'Module 5: Macroeconomic Concepts (6 hrs)', topics: 'National Income, GDP, GNP, Inflation, Deflation, Unemployment, Fiscal & Monetary Policy, Role of RBI and Government.' }
      ],
      references: [
        'R. Panneerselvam — Engineering Economics (PHI Learning, 2nd Ed, 2013)',
        'D.M. Mithani — Managerial Economics (Himalaya Publishing House)',
        'M.L. Jhingan — Microeconomic Theory (Vrinda Publications)',
        'Chan S. Park — Contemporary Engineering Economics (Pearson, 6th Ed, 2015)',
        'Paul A. Samuelson & William D. Nordhaus — Economics (McGraw Hill, 19th Ed)'
      ],
      pyqs: {
        midTerm: [
          'Q1. Define economics. (2M)',
          'Q2. Explain Production Function. (2M)',
          'Q3. What happens to demand when the price of a good increases? Explain. (2M)',
          'Q4. Define Fixed, Variable, Total cost. (2M)',
          'Q5. Explain the law of diminishing marginal utility. (3M)',
          'Q6. Explain the concept of opportunity cost with a suitable example. (3M)',
          'Q7. What is Average Revenue? Draw AR Curve in perfect competition. (3M)',
          'Q8. Analyze relationship between demand, supply and price determination in a competitive market. (4M)',
          'Q9. Examine & explain various types of Return to Scale with suitable examples. (4M)',
          'Q10. Analyze key differences between microeconomics and macroeconomics. (4M)'
        ],
        endTerm: [
          'Part A-1. Design a simple pricing experiment to calculate price elasticity of demand for a web hosting service. (2M)',
          'Part A-2. Construct a basic cost model for a freelance software developer (fixed & variable costs). (2M)',
          'Part A-3. Propose a competitive non-price strategy for a new regional ISP entering an oligopoly market. (2M)',
          'Part A-4. Create a basic checklist of economic factors before investing in local servers (time value of money). (2M)',
          'Part A-5. Devise a brief proposal on how a tech startup adapts hiring during national economic deflation. (2M)',
          'Part B-6. Define Law of Demand and Law of Supply with smartphone price drop example. (10M)',
          'Part B-7. Fixed, Variable, Marginal costs; calculate total cost for Rs.50,000 rent + Rs.500/license for 100 licenses. (10M)',
          'Part B-8. Monopoly market structure with tech giant example. (10M)',
          'Part B-9. Payback Period: Rs.1,00,000 AI tool saving Rs.25,000 annually. (10M)',
          'Part B-12. Break-even Analysis for app subscriptions. (10M)',
          'Part C-13. Compare and contrast NPV and IRR for evaluating engineering projects. (10M)',
          'Part C-17. Buy physical servers vs rent cloud storage (AWS/Azure) using CVP analysis. (10M)'
        ]
      }
    },
    {
      id: 'DOEE250147',
      code: 'DOEE250147',
      name: 'Microprocessors and Microcontrollers',
      ltp: { l: 2, t: 1, p: 2, cr: 4 },
      hasLab: true,
      modules: [
        { id: 'mp-m1', title: 'Module 1: 8086 Architecture', topics: '8086 internal architecture, Memory Organization, Addressing modes, Immediate & Register data, Minimum/Maximum mode, Real & Protected modes, Address translation, Paging.' },
        { id: 'mp-m2', title: 'Module 2: 8086 Instruction Set & Interrupts', topics: 'Data transfer, Arithmetic, Bit manipulation, String, Branch, Processor control instructions, 8086 interrupts, 8259A interrupt controller.' },
        { id: 'mp-m3', title: 'Module 3: Keyboard & Display Interfacing', topics: 'Keyboard interfacing, LED displays, 8279 keyboard/display controller (Block diagram, Pin description, Functional description, 8086 connections).' },
        { id: 'mp-m4', title: 'Module 4: Advanced Microprocessors', topics: 'Pentium & Pentium Pro architectures, RISC concepts, Super scalar architecture, Pipelining (Pentium II, III, 4), RISC vs CISC comparison.' },
        { id: 'mp-m5', title: 'Module 5: Introduction to Microcontrollers', topics: '8051 (MCS 51 family) architecture, comparison of 8-bit microcontrollers, interfacing LCD, Stepper motor, Keyboard, ADC/DAC, 8096 architecture.' }
      ],
      references: [
        'D. Hall — Microprocessor and Interfacing (8086) (2nd Ed, TMH)',
        'Gibson — Microprocessor and Interfacing (2nd Ed, PHI)',
        'Triebel and Singh — The 8088 and 8086 Microprocessors (PHI)',
        'Brey — Intel Microprocessors, 8086 to Pentium Pro (4th Ed, PHI/Pearson)',
        'Ajay Deshmukh — Microcontrollers (Theory and Applications) (TMH)',
        'M.A. Mazidi & J.G. Mazidi — The 8051 Microcontroller and Embedded Systems (Pearson)'
      ],
      pyqs: {
        midTerm: [
          'Q1. Explain the pipelining mechanism used in 8086 architecture. (2M)',
          'Q2. Write and explain any three Arithmetic instructions of 8086. (2M)',
          'Q3. Find Status of flags CF, OF, SF, ZF, PF & Accumulator: (i) MOV AL, 9CH; MOV BL, 8FH; ADD AL, BL (ii) MOV AX, 2000H; MOV BX, 3000H; SUB AX, BX. (2M)',
          'Q4. Calculate physical memory address: (i) CS=1FABH, IP=10A1H (ii) MOV AX, [BX+SI] with BX=1200H, SI=0010H, DS=2450H. (2M)',
          'Q5. Explain the concept of Memory banking in 8086. (3M)',
          'Q6. What is segmentation in 8086 memory organization and its advantages? (3M)',
          'Q7. Write an 8086 program to add two numbers stored in memory and store result in another location. (3M)',
          'Q8. Explain different memory addressing modes in 8086 with examples. (4M)',
          'Q9. Draw and explain the internal architecture of 8086. (4M)',
          'Q10. Write an 8086 program to check whether a number stored in AL is even or odd. (4M)'
        ],
        endTerm: [
          'Part A-1. List all internal registers of the 8086 microprocessor and their function. (2M)',
          'Part A-2. Explain instructions of 8086: DAA, XCHG, JA, JG. (2M)',
          'Part A-3. Draw block diagram of 8279 and label its main components. (2M)',
          'Part A-4. Compare RISC and CISC Processors. (2M)',
          'Part A-5. Write two power saving modes of operation in 8051. (2M)',
          'Part B-6. Explain different memory addressing modes in 8086 with examples. (10M)',
          'Part B-7. Write an 8086 program to perform BCD addition of two 16-bit numbers. (10M)',
          'Part B-8. Draw and explain minimum mode operation of 8086. (10M)',
          'Part B-9. Draw block diagram of 8259 PIC and discuss interrupt handling. (10M)',
          'Part B-12. Draw and explain Architecture of 8051 microcontroller and addressing modes. (10M)',
          'Part C-13. Draw and explain internal architecture of 8086. (10M)',
          'Part C-15. Draw timing diagrams for Read and Write operations in minimum & maximum mode. (10M)',
          'Part C-18. Draw and explain interfacing of LCDs with 8051 Microcontroller. (10M)'
        ]
      }
    }
  ],

  // All 66 Labs from the 4 Lab-Bearing Subjects
  initialLabs: [
    // Python (36)
    ...[
      'Take name and age from user and display it',
      'Illustrate arithmetic, relational, logical, and bitwise operators',
      'Check the data type of given variables',
      'Swap two variables',
      'Check whether a number is even or odd',
      'Find the largest among three numbers',
      'Check if a number is positive, negative or zero',
      'Check whether a year is a leap year or not',
      'Calculate grade based on marks',
      'Print the multiplication table of a number',
      'Find the factorial of a number using a loop',
      'Display Fibonacci series up to n terms',
      'Find the sum of digits of a number',
      'Print all prime numbers in a given range',
      'Python function to produce pyramid triangles',
      'Count vowels and consonants in a string',
      'Reverse a string',
      'Check whether a string is a palindrome',
      'Find length of a string without using len()',
      'Remove all punctuation from a string',
      'Find largest and smallest number in a list',
      'Add elements to a list and sort them',
      'Find sum and average of list elements',
      'Find duplicates in a list',
      'Convert a list to a tuple and vice versa',
      'Function to calculate factorial of a number',
      'Function to check whether a number is prime',
      'Function that returns the square of a number',
      'Function to count even and odd numbers in a list',
      'Recursive function to find the nth Fibonacci number',
      'Triangle area from 3 sides with assert validation',
      'Create and write to a text file',
      'Read contents of a file and display it',
      'Count number of lines and words in a file',
      'Append data to an existing file',
      'Copy contents from one file to another'
    ].map((title, i) => ({
      id: `py-lab-${i + 1}`,
      subjectId: 'DCSE250079',
      exp: `Exp ${String(i + 1).padStart(2, '0')}`,
      title,
      status: 'pending',
      viva: 'Not prepared',
      record: 'Pending',
      date: '',
      notes: ''
    })),

    // Digital Electronics (10)
    ...[
      'Verification of Logic Gates (AND, OR, NOT, NAND, NOR, XOR, XNOR)',
      'Universal Gates Implementation (NAND / NOR only)',
      'Boolean Expression Simplification & Gate Implementation',
      'Design of Half Adder and Full Adder',
      'Design of Half Subtractor and Full Subtractor',
      'Multiplexer (4:1 MUX) and Demultiplexer (1:4 DEMUX)',
      'Flip-Flop Implementations (SR, D, T, JK)',
      'Asynchronous & Synchronous Up/Down Counters (mod-8, mod-10)',
      'Shift Registers (SIPO, SISO, PIPO, PISO)',
      'BCD to 7-Segment LED Display Decoder'
    ].map((title, i) => ({
      id: `de-lab-${i + 1}`,
      subjectId: 'DOEE250059',
      exp: `Exp ${String(i + 1).padStart(2, '0')}`,
      title,
      status: 'pending',
      viva: 'Not prepared',
      record: 'Pending',
      date: '',
      notes: ''
    })),

    // Computer Aided Graphics Design (10)
    ...[
      'Implement DDA Line Drawing Algorithm using C/C++ or Python',
      'Perform 2D Transformations (Translation, Rotation, Scaling, Reflection)',
      'Implement Cohen-Sutherland Line Clipping Algorithm',
      'Create and Transform 3D Objects (Cube, Sphere) using Blender',
      'Apply Perspective and Parallel Projections to a 3D model',
      'Design a Logo using vector graphic tools (Illustrator / Inkscape)',
      'Create a Poster or Brochure using typography, color themes, and shapes',
      'Draw a 2D Engineering Component using AutoCAD with layers & dimensions',
      'Model a Simple 3D Object in AutoCAD and apply rendering',
      'Export and Annotate Drawings from AutoCAD for documentation'
    ].map((title, i) => ({
      id: `cg-lab-${i + 1}`,
      subjectId: 'DCSA250016',
      exp: `Exp ${String(i + 1).padStart(2, '0')}`,
      title,
      status: 'pending',
      viva: 'Not prepared',
      record: 'Pending',
      date: '',
      notes: ''
    })),

    // Microprocessors and Microcontrollers (10)
    ...[
      'Microprocessor 8086 based development system',
      'Simple arithmetic programs in 8086',
      'Array manipulation programs in 8086',
      'Code conversion programs in 8086',
      'LED Bank interface with 8086',
      'ADC, DAC interface with 8086',
      'Stepper Motor interface',
      'Programming exercises in C and assembly covering program & data memory',
      'I/O port, Peripheral & external interrupt, power saving modes',
      'Interfacing devices: keys, relays, LEDs, 7-segment, LCD, Matrix keyboard'
    ].map((title, i) => ({
      id: `mp-lab-${i + 1}`,
      subjectId: 'DOEE250147',
      exp: `Exp ${String(i + 1).padStart(2, '0')}`,
      title,
      status: 'pending',
      viva: 'Not prepared',
      record: 'Pending',
      date: '',
      notes: ''
    }))
  ],

  initialTasks: [
    { id: 't1', title: 'Complete Python File Handling Lab (Exp 32-36)', subjectId: 'DCSE250079', category: 'Lab Record', due: '2027-01-05', priority: 'High', done: false },
    { id: 't2', title: 'Solve Engineering Math II Fourier Series PYQs', subjectId: 'DASH250039', category: 'Exam Prep', due: '2027-01-06', priority: 'High', done: false },
    { id: 't3', title: 'Prepare K-Map & Flip-Flop Viva Questions', subjectId: 'DOEE250059', category: 'Viva', due: '2027-01-08', priority: 'Medium', done: false },
    { id: 't4', title: 'Export AutoCAD 2D Component Drawing', subjectId: 'DCSA250016', category: 'Assignment', due: '2027-01-10', priority: 'Medium', done: false },
    { id: 't5', title: 'Review 8086 Addressing Modes & Timing Diagrams', subjectId: 'DOEE250147', category: 'Exam Prep', due: '2027-01-12', priority: 'Low', done: false }
  ]
};
