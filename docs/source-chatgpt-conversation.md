> Source: https://chatgpt.com/share/6b3569f4-3470-83e8-bff5-df1ca4e84188?ogimg=plain
> Title: Respond to Greeting (EduCopy concept & parallel prototype plan)
> Archived: 2026-12-31

---
Log inSign up for free

This is a copy of a shared ChatGPT chat. It won't be added to memory.

Report conversation

Today 1:29 AM

1. ####  
Now I understand the idea you're trying to build. You're not simply looking for cheaper paper. You want to reduce the cost of education by replacing traditional notebooks and copies with an affordable electronic alternative.  
And I think this is an interesting product-development opportunity, particularly in countries like Nepal, where students need multiple notebooks every academic year.  
Let's approach this as an engineering and product-design problem.  
## The idea: An electronic notebook for everyone  
Imagine a device that costs around NPR 500–1,000, which a student can use for an entire academic year instead of purchasing multiple notebooks.  
The student should be able to:  
   * Write daily classroom notes.  
   * Erase and reuse the writing surface.  
   * Organize notes by subject.  
   * Save important notes.  
   * Charge it occasionally.  
   * Use it without an internet connection.  
The biggest challenge is achieving that price. A conventional tablet is too expensive, and adding electronics to a disposable sheet of paper would probably cost more than the paper itself.  
## 1\. Existing technology we can build upon  
  
A. Pressure-sensitive LCD writing tablet  
Low cost  
   * No continuous power required.  
   * Write and erase thousands of times.  
   * No paper or ink.  
In Nepal, I found examples listed around NPR 399–899\.  
  
Daraz  
+1  
  
B. E-paper notebook  
   * Stores handwritten notes.  
   * Very low power consumption.  
   * Can retain pages without continuous power.  
The problem is display and electronics cost.  
  
Daraz  
+1  
  
C. Reusable physical notebook  
   * Special reusable pages.  
   * Write with compatible erasable ink.  
   * Scan pages using a smartphone before erasing.  
This avoids an expensive electronic display.  
  
Techixia  
## 2\. What I would try building  
Proposed concept OpenCopy – A reusable electronic copy  
  
[notebookcheck.nl](https://www.notebookcheck.nl/De-Montblanc-Digital-Paper-wil-het-opnemen-tegen-de-Kindle-Scribe-en-reMarkable-Paper-Pro-maar-is-niet-goedkoop.1121278.0.html?utm%5Fsource=chatgpt.com)  
Imagine an A4-sized device with:  
   * A large writing surface.  
   * A stylus that feels like writing on paper.  
   * A save-page button.  
   * Previous and next page buttons.  
   * Subject-wise note storage.  
   * USB-C charging.  
   * An SD card for storage.  
However, there is an important engineering challenge: a cheap LCD writing tablet cannot automatically save each page. We would need a different display technology or an additional digitizing system.  
## 3\. How I would approach the cost  
| Component    | Proposed approach          |  
| ------------ | -------------------------- |  
| Display      | Reusable LCD initially     |  
| Controller   | Low-cost MCU               |  
| Storage      | MicroSD                    |  
| Power        | Small rechargeable battery |  
| Input        | Stylus                     |  
| Connectivity | Optional USB               |  
| Software     | Simple offline interface   |  
I would avoid Wi-Fi, Android, a touchscreen computer, and expensive e-paper in the first prototype.  
One important point: We should not try to compete with a NPR 400 notebook by making a NPR 5,000 electronic notebook. The economics must actually work.  
## 4\. I need to understand one critical thing  
This decision will completely change our hardware architecture.  
Question 1: What should happen to written notes?  
Save every page, just like a real notebook. Students can revisit old notes.  
Write, erase, and reuse the same surface. Saving isn't necessary.  
Both: reuse the screen but save important pages electronically.  
Question 2: What size should the device be?  
A4 – Normal copy size  
A5 – Half of a normal copy  
Any size, as long as it is affordable  
Submit  
I want us to approach this as a real product that could eventually be manufactured in Nepal, not just another electronic gadget.  
Sources
2. ####  
Yes! And now we're getting somewhere interesting. We can potentially build a reusable writing tablet that saves handwritten notes to a memory card and allows students to manage them through an app.  
The important thing is that we don't need to invent a completely new display. We need to modify the technology used in existing LCD writing tablets.  
There is one technical limitation we need to solve.  
## 1\. Why ordinary LCD writing tablets cannot save notes  
  
[beaverpad.ca](https://beaverpad.ca/how-does-lcd-writing-tablets-work.html?utm%5Fsource=chatgpt.com)  
A typical LCD writing tablet works using a pressure-sensitive display.  
   1. You press the stylus against the surface.  
   2. Pressure changes the optical state of the display material.  
   3. The writing appears.  
   4. An electrical signal triggers the erase function.  
But the tablet generally doesn't know the actual coordinates of every stroke. It only displays the result.  
Adding an ESP32 and microSD card won't solve this by itself. We need a way to capture the handwriting.  
## 2\. Three ways we could capture handwriting  
  
Option A: Resistive digitizer layer  
Worth prototyping  
Add a transparent touch-sensing layer over the writing surface.  
   * Detects X and Y coordinates.  
   * An MCU records the strokes.  
   * Works with a pressure-based stylus.  
   * Can be connected to microSD.  
The principle is documented by [Texas Instruments](https://www.ti.com/lit/an/slaaeu1a/slaaeu1a.pdf?ts=1795396523200&utm%5Fsource=chatgpt.com#page=2).  
  
Option B: Electromagnetic digitizer  
   * Detects a compatible electronic pen.  
   * Can capture pen position and pressure.  
   * Better handwriting experience.  
   * More complicated and potentially expensive.  
[How electromagnetic digitizers work](https://www2.eecs.berkeley.edu/Pubs/TechRpts/1996/ERL-96-11.pdf?utm%5Fsource=chatgpt.com#page=21).  
  
Option C: Smart pen  
Put the electronics inside the pen instead of the writing surface.  
   * Pen tracks its own movement.  
   * Stores strokes.  
   * Sends data to the device or phone.  
   * Potentially allows a simpler display.  
[Example of a low-cost smart stylus research project](https://course.ece.cmu.edu/~ece500/projects/s26-teama1/wp-content/uploads/sites/400/2026/02/Team%5FA1%5FBeasley%5FCherry%5FToussaint%5Fdesign%5Freport.docx.pdf?utm%5Fsource=chatgpt.com#page=1).  
## 3\. Proposed hardware architecture  
For a first prototype, I would investigate a resistive digitizer.  
  
[cdiscount.com](https://www.cdiscount.com/informatique/clavier-souris-webcam/xiaomi-10-tablette-graphique-ecriture-vert-manus/f-1070217-xia6438081044462.html?utm%5Fsource=chatgpt.com)  
The architecture would look like this:  
text  
```  
             STYLUS  
                |  
                v  
       Resistive Digitizer  
                |  
                v  
        Touch Controller  
                |  
                v  
             ESP32  
           /       \  
          v         v  
       microSD    Bluetooth  
          |          |  
          v          v  
     Saved Notes   Mobile App  
          |  
          v  
       PNG / PDF  
```  
The ESP32 can record strokes as coordinate data instead of saving screenshots. For example:  
json  
```  
{  
  "page": 1,  
  "strokes": [  
    {  
      "points": [  
        [120, 80],  
        [122, 82],  
        [125, 85],  
        [129, 88]  
      ]  
    }  
  ]  
}  
```  
The application can reconstruct these strokes and export the page as PDF or an image.  
We could also support:  
   * Subject folders.  
   * Page numbering.  
   * Searchable notes.  
   * Automatic backup.  
   * Offline operation.  
## 4\. One existing product proves the concept  
  
[walmart.ca](https://www.walmart.ca/en/ip/BeaverPad-10-LCD-Writing-Pad-Graphics-Tablet-Grey-Bluetooth-Save-Function/2GFRJWNXREFK?utm%5Fsource=chatgpt.com)  
The BeaverPad BP-1000 is an example of an LCD writing tablet with saving functionality. Its manufacturer describes capturing stylus movement and transferring stored notes to a phone.  
  
BeaverPad® Canada  
+1  
This means the general concept is technically possible. Our challenge is making a much cheaper implementation.  
## 5\. My proposed development strategy  
I would build it in three stages:  
| Stage       | Development                               |  
| ----------- | ----------------------------------------- |  
| Prototype 1 | Digitizer + ESP32 + microSD               |  
| Prototype 2 | Integrate with reusable LCD display       |  
| Prototype 3 | Mobile application and subject management |  
One important engineering detail: a conventional resistive touchscreen detects pressure at the contact point, but a separate display may be needed to show the strokes. We must make sure the display and digitizer work together.  
## 6\. Let's decide the product architecture  
I have two questions that will significantly affect the design.  
First: Would you accept a device that has an LCD writing surface but requires a smartphone to view and organize saved notes? Or must the device itself show all saved pages?  
Second: What price are you targeting for the finished product?  
My suggestion would be to investigate a target of NPR 1,000–1,500 initially, without assuming that this cost is already achievable.  
I would rather develop something that genuinely replaces ten or fifteen physical notebooks than build another expensive tablet.
3. ####  
Now I understand the product much better. You're imagining an entire school bag of books and copies inside one affordable electronic device.  
Not just an electronic writing tablet. Not just a PDF reader.  
You're describing a complete digital school notebook with a built-in system for managing the student's entire syllabus.  
I actually like this direction because we can design the device around how students already study, rather than forcing them to learn a completely new way of studying.  
## 1\. The product concept  
Let's call it EduCopy for now.  
  
[jiemodui.com](https://www.jiemodui.com/N/67937.html?utm%5Fsource=chatgpt.com)  
Imagine a student switches on the device and sees:  
# EduCopy  
PROPOSED HOME SCREEN  
My Study Space  
My Books  
All syllabus books  
My Notes  
Subject-wise notes  
Extra Copy  
Practice and rough work  
My Files  
PDFs and documents  
One device. One place for all your study materials.  
## 2\. How each section works  
My Books  
   * English  
   * Nepali  
   * Mathematics  
   * Science  
   * Social Studies  
   * Other syllabus subjects  
Students can read their textbooks without purchasing printed copies, provided the digital content is legally available.  
My Notes  
Each subject has its own notebook.  
For example:  
Mathematics  
Chapter 1: Algebra  
Saved  
Science  
   * Chapter 1: Measurement  
   * Chapter 2: Living Organisms  
English  
   * Grammar  
   * Writing  
   * Vocabulary  
Extra Copy  
This is essentially an unlimited reusable notebook.  
Students can write anything, solve mathematics problems, draw diagrams, practise handwriting, and create temporary notes.  
They can save, rename, delete, and organize pages.  
## 3\. What hardware should we build?  
This is where our electronics engineering work begins.  
  
[techradar.com](https://www.techradar.com/tablets/ereaders/i-love-kobos-e-ink-writing-tablets-but-theres-one-critical-area-where-kindle-has-them-beat?utm%5Fsource=chatgpt.com)  
I would investigate an electronic paper display rather than a conventional reusable LCD writing tablet.  
Why?  
   * It can display complete textbook pages.  
   * It can display saved handwritten notes.  
   * It consumes very little power when displaying a static page.  
   * It can provide a paper-like reading experience.  
The architecture could be:  
text  
```  
          EDUCOPY  
              |  
      Main Controller  
              |  
      +-------+-------+  
      |       |       |  
   Display  Storage  Buttons  
      |       |       |  
    Books   Notes    Menu  
      |  
   Stylus / Touch  
      |  
   Handwriting  
```  
One important distinction: a normal e-paper display doesn't automatically detect handwriting. We need a compatible digitizer layer and stylus.  
For a first prototype, a Raspberry Pi or suitable Linux SBC could handle books, PDFs and the user interface. A dedicated touch controller could handle handwriting. Later, we can investigate a lower-cost custom embedded design.  
## 4\. The biggest challenge: affordability  
We should design this differently from commercial tablets.  
No unnecessary camera, gaming hardware, expensive processor, cellular modem, or powerful operating system.  
Our priorities should be:  
   1. Reading textbooks.  
   2. Writing notes.  
   3. Saving handwritten pages.  
   4. Managing subjects.  
   5. Long battery life.  
   6. Affordable manufacturing.  
I would not promise a particular selling price until we have selected the display and digitizer. Those two components will heavily influence the cost.  
## 5\. One important question about your vision  
Imagine a student buys this device at the beginning of Class 9 and uses it until Class 12.  
Would you want the device to work like:  
A. A completely paper-like device: black-and-white screen, stylus, reading and writing, no distractions.  
B. A small Android tablet: colour screen, touch interface, applications, books and handwriting.  
C. A dedicated electronic notebook: no Android, no unnecessary apps, just books, notes, practice copy and file management.  
My initial inclination is to investigate option C because the product's purpose is to make education cheaper, not to create another expensive tablet.  
I think the most important principle of this project should be: A student's financial situation should never determine how many books and notebooks they can afford to study with.
4. ####  
Then let's make that our fundamental product requirement:  
EduCopy must be a complete, standalone digital learning device. A student should not need a smartphone, computer, or internet connection to use it.  
It should combine the functions of a textbook, exercise book, rough copy, library, and personal study notebook in one device.  
I would design it as a dedicated educational computer, not a conventional tablet.  
## 1\. The complete device concept  
  
[t.cj.sina.com.cn](https://t.cj.sina.com.cn/articles/view/6192937794/17120bb42020021lzx?from=tech&utm%5Fsource=chatgpt.com)  
The device would have five main sections:  
1\. Library  
Textbooks, PDFs, syllabus and reference materials.  
2\. My Notes  
Separate handwritten notebooks for every subject.  
3\. Practice Copy  
Mathematics, diagrams, rough work and handwriting.  
4\. File Manager  
Organize documents, assignments and saved pages.  
5\. Study Tools  
Calculator, dictionary, flashcards, timetable and offline learning resources.  
## 2\. Hardware architecture I recommend  
Here is how I would divide the electronics.  
| Component        | Purpose                        |  
| ---------------- | ------------------------------ |  
| E-paper display  | Reading textbooks and writing  |  
| Touch digitizer  | Detecting stylus movement      |  
| Main processor   | Running the learning interface |  
| RAM              | Running applications           |  
| MicroSD          | Local books and notes          |  
| Flash memory     | Operating system               |  
| Battery          | Portable operation             |  
| USB-C            | Charging and file transfer     |  
| Physical buttons | Navigation and shortcuts       |  
One important engineering consideration: an e-paper display is excellent for reading and battery life, but some panels refresh slowly. We need a panel and digitizer combination that supports comfortable handwriting.  
## 3\. The software should work completely offline  
I would use Linux for the first development prototype.  
text  
```  
                EDUCOPY  
                   |  
              Linux OS  
                   |  
             EduCopy App  
                   |  
       +-----------+-----------+  
       |           |           |  
     Library     Notebook    Practice  
       |           |           |  
     PDF/EPUB   Handwriting   Drawing  
       |           |           |  
       +-----------+-----------+  
                   |  
              File Manager  
                   |  
              Local Storage  
                   |  
                microSD  
```  
Internet connectivity would be optional, not a requirement.  
Students could receive textbooks, notes and educational materials through USB or a memory card.  
## 4\. The most important design decision: Display  
There are three technologies worth investigating.  
  
E-paper  
Best for reading and battery efficiency. Potentially expensive and slower to refresh.  
  
Monochrome LCD  
Potentially economical and suitable for simple interfaces, but display quality and viewing angles need consideration.  
  
TFT LCD  
Supports colour, diagrams and smooth interaction. Generally consumes more power.  
My recommendation is to prototype with an inexpensive LCD or TFT first, then investigate e-paper for the final product. We shouldn't commit to e-paper before comparing actual display and digitizer costs.  
## 5\. Let's establish the product requirements  
I want to make sure we don't accidentally build an expensive tablet when the goal is to replace expensive books and copies.  
EduCopy – Initial product specification  
1\. Target selling price in Nepal  
Below NPR 1,500  
NPR 1,500–2,500  
NPR 2,500–4,000  
NPR 4,000–6,000  
2\. Display preference  
Black and white, paper-like  
Colour display  
Whichever is cheaper and practical  
3\. Physical size  
A4 notebook size  
A5 notebook size  
Compact and portable  
4\. Battery expectation  
At least one week  
Around one month  
One full school day is enough  
Confirm product requirements  
My long-term vision for this project: A student purchases one device and uses it for several academic years. Textbooks can be updated, notebooks never run out of pages, and students don't have to keep buying physical copies.  
Let's engineer it from the ground up, with affordability as the main design constraint.
5. ####  
Now we're getting to the most important engineering question in this project. And I want to explore your NPR 400 writing tablet idea before we spend money on an expensive touchscreen.  
My answer is: We might be able to reuse the NPR 400 LCD writing tablet, but we need to distinguish between extracting what is displayed and actually capturing the handwriting as digital data.  
Those are two different problems.  
## 1\. Can we extract handwriting from a NPR 400 writing tablet?  
  
[eclecti.cc](https://eclecti.cc/hardware/a-failed-hack-boogie-board-lcd-writing-tablet?utm%5Fsource=chatgpt.com)  
A typical inexpensive writing tablet has:  
   * A special pressure-sensitive LCD panel.  
   * A flexible electrode structure.  
   * A small circuit for controlling the erase function.  
   * A coin-cell battery.  
When you write, the pressure changes the appearance of the liquid-crystal layer.  
The problem is that the tablet doesn't normally produce digital X and Y handwriting coordinates.  
So connecting an ESP32 to its existing circuit won't automatically let us save the handwriting.  
But there are three approaches worth investigating.  
I think there is a way to reduce the cost, and we should separate the device into two functions.  
   1. Reading: Display the contents of textbooks and PDFs.  
   2. Writing: Capture handwriting and save it digitally.  
These functions don't necessarily need the same technology.  
## 2\. Can we avoid a touchscreen?  
Absolutely. A touchscreen is not mandatory.  
We could use physical buttons for navigation:  
   * Up and down to move through books.  
   * Left and right to change pages.  
   * Select to open a book.  
   * Dedicated button to open the practice notebook.  
For handwriting, however, we still need a way to detect where the pen is touching.  
A touchscreen is one solution, but a dedicated pen digitizer is another.  
## 3\. Can we use the NPR 400 LCD tablet as the display?  
This is the most interesting part of your question.  
  
[virtual-space.fr](https://www.virtual-space.fr/boutique/Tablette-dEcriture-Bloc-Notes-Ecran-LCD-12cm-Noir-p551373380?utm%5Fsource=chatgpt.com)  
There are two different things we need to understand:  
A. Extracting what you wrote  
The existing tablet displays handwriting through changes in its pressure-sensitive liquid-crystal material. It generally doesn't provide a digital image or coordinate data.  
  
BeaverPad® Canada  
We could investigate capturing the visible writing using a small camera or optical sensor, but this would introduce additional hardware and software.  
B. Displaying a textbook on that tablet  
Unfortunately, a standard NPR 400 writing tablet cannot do this.  
Its display is not a conventional pixel-addressable screen. It cannot receive an image of a textbook and render the text and pictures.  
That means we cannot simply connect an ESP32 and show a PDF on it.  
## 4\. Three possible ways to reuse inexpensive writing technology  
  
Approach 1: Optical capture  
A camera captures the writing surface before it is erased. Software converts the image into a saved page.  
This is relatively easy to experiment with, but not ideal for capturing every pen stroke continuously.  
  
Approach 2: Smart pen  
Electronics inside the pen capture its movement. Some technologies use specially patterned surfaces to determine exact coordinates.  
  
livescribe.com  
+1  
This could allow us to avoid a conventional touchscreen.  
  
Approach 3: One display for everything  
Use a proper display with a digitizer. The same surface displays textbooks, handwritten notes and practice pages.  
This is the most straightforward architecture for our final product, although display costs could be higher.  
## 5\. I want to propose an experiment before we design a PCB  
Buy one inexpensive NPR 400 writing tablet.  
We can investigate:  
   1. Its display construction.  
   2. Its erase circuit.  
   3. Whether the panel exposes any useful electrical signals during writing.  
   4. Whether optical capture can reliably recover the written content.  
   5. Whether we can modify it without destroying the writing experience.  
This experiment will tell us whether the cheap writing surface can become part of our product.  
## 6\. One question that will help me understand your idea  
Imagine the final device:  
  
[t.cj.sina.com.cn](https://t.cj.sina.com.cn/articles/view/6192937794/17120bb42020021lzx?from=tech&utm%5Fsource=chatgpt.com)  
Would you prefer:  
   * Option A: One screen that displays textbooks and also lets students write directly on it.  
   * Option B: Two separate surfaces: one cheap reusable writing surface and another display for reading textbooks.  
   * Option C: Whatever architecture achieves the lowest possible manufacturing cost, even if we need to invent a different technology.  
I am particularly interested in Option C.  
I don't want us to assume that a touchscreen is compulsory, or that an expensive e-paper panel is the only solution. Let's investigate the cheapest workable combination of existing technologies first.
6. ####  
Then I think we should change our engineering strategy completely.  
Our target should not be to build a cheaper tablet. It should be to build the cheapest possible educational device that can replace physical textbooks and notebooks.  
I want to establish one rule:  
Every component must justify its cost by helping a student read, write, or learn.  
We should avoid Android, powerful processors, cameras, speakers, expensive touchscreens, and unnecessary connectivity.  
## 1\. The architecture I'd investigate first  
  
[musnap.com](https://www.musnap.com/products/musnap-ocean-64gb-4gb-7-ebook-reader-supports-handwriting-7-e-ink-paper-tablet-with-long-battery-life-for-reading-and-writing?utm%5Fsource=chatgpt.com)  
A simple device with:  
   * One display for reading books.  
   * Physical buttons for navigation.  
   * A low-cost writing mechanism.  
   * Local memory for textbooks and notes.  
   * Rechargeable battery.  
   * Simple offline software.  
But I would investigate whether the reading and writing functions can use different technologies. That could save substantial money.  
## 2\. The three architectures we should compare  
My preferred research direction  
Design A: Separate reading and writing technologies  
  
[goodereader.com](https://goodereader.com/blog/electronic-readers/y-ben-p47l-is-a-mini-e-reader-with-a-4-7-inch-screen?utm%5Fsource=chatgpt.com)  
   * Reading: inexpensive monochrome display.  
   * Writing: reusable LCD writing surface.  
   * Navigation: physical buttons.  
   * Storage: microSD.  
   * Controller: one main processor.  
The challenge is capturing and saving handwriting from the reusable writing surface.  
Design B: One display for everything  
  
[alibaba.com](https://www.alibaba.com/showroom/e-ink-tablet-for-note-taking.html?utm%5Fsource=chatgpt.com)  
   * One display for textbooks and handwriting.  
   * Digitizer for pen input.  
   * Local storage.  
   * No separate writing panel.  
Simpler user experience, but potentially expensive.  
Design C: Extremely simple electronic reader plus smart pen  
  
[wired.com](https://www.wired.com/review/kobo-elipsa-2e/?utm%5Fsource=chatgpt.com)  
   * Reading on a simple screen.  
   * Pen independently captures handwriting.  
   * Saved pages stored locally.  
This could avoid an expensive touchscreen, but pen tracking needs investigation.  
## 3\. What the display costs tell us  
I found an indicative supplier listing for a six-inch, black-and-white e-paper module at around twenty-six US dollars. A seven-and-a-half-inch module is listed around twenty-nine US dollars. These are component prices, not complete-device costs, and exclude shipping and import expenses.  
  
GOOD DISPLAY  
+1  
That tells us something important: buying ready-made e-paper modules is unlikely to meet an extremely low selling price.  
We should investigate ordinary monochrome LCDs, recycled display panels, and locally assembled hardware too.  
## 4\. My proposed first experiment  
Before designing the final PCB, I would spend very little on a proof of concept:  
   1. Purchase one ordinary LCD writing tablet.  
   2. Purchase a small display module.  
   3. Connect a microcontroller to the reading display.  
   4. Investigate whether the writing tablet can be optically captured or electrically digitized.  
   5. Store captured notes on microSD.  
   6. Test whether the complete system can operate offline.  
The standard writing tablet's pressure-sensitive layer is not a normal addressable display, so we must not assume it can be driven like an LCD monitor.  
  
BeaverPad® Canada  
+1  
## 5\. One principle I want us to follow  
Let's distinguish between two prices:  
   * Prototype cost: What it costs us to build one working device.  
   * Mass-production cost: What it costs to manufacture hundreds or thousands of devices.  
A prototype costing NPR 5,000 might eventually lead to a much cheaper manufactured product, but we need real supplier quotations and testing before claiming that.  
I want to establish one target before we select components:  
What is the absolute maximum selling price you want to achieve?  
For example, NPR 500, NPR 1,000, or NPR 1,500?  
That number will determine whether we pursue a modified LCD writing tablet, a simple electronic reader, or a completely different architecture.  
Sources
7. ####  
Exactly. I agree with your approach. We shouldn't sacrifice the product's functionality before we've even designed it.  
Let's reverse the process:  
   1. First, design a complete device that actually works.  
   2. Identify the technologies needed for each function.  
   3. Build a working prototype.  
   4. Test it with real students.  
   5. Then optimize the design to reduce manufacturing costs.  
For now, let's not impose an arbitrary NPR 500 or NPR 1,000 limit.  
## Our first engineering target: EduCopy V1  
I want to design a standalone device with these capabilities:  
   * Read textbooks and PDFs.  
   * Write handwritten notes.  
   * Maintain separate notebooks for every subject.  
   * Have unlimited reusable practice pages.  
   * Save and retrieve notes locally.  
   * Work without internet or a smartphone.  
   * Support Nepali and English.  
   * Run on a rechargeable battery.  
## 1\. Proposed physical design  
  
[store.bigme.vip](https://store.bigme.vip/es/products/b1051-black-and-white-e-ink-smart-tablet-with-300ppi?utm%5Fsource=chatgpt.com)  
For V1, I suggest one integrated screen rather than two separate writing and reading surfaces.  
Why? A student shouldn't have to switch between two devices or surfaces to read a lesson and write notes about it.  
## 2\. Proposed hardware architecture  
text  
```  
                 EDUCOPY V1  
                     |  
       +-------------+-------------+  
       |             |             |  
    Display       Processor      Controls  
       |             |             |  
   E-paper /      Linux SBC     Physical buttons  
   LCD + Pen         |          Power button  
   Digitizer         |  
       |       +-----+------+  
       |       |            |  
       |     Storage      Battery  
       |       |            |  
       +-------+------------+  
               |  
          EduCopy OS  
               |  
       +-------+--------+  
       |       |        |  
     Books   Notes   Practice  
       |       |        |  
       +-------+--------+  
               |  
          Local Files  
```  
### Hardware decisions  
| Subsystem        | V1 proposal                        |  
| ---------------- | ---------------------------------- |  
| Display          | Large monochrome or colour display |  
| Writing          | Dedicated stylus digitizer         |  
| Processor        | Linux-capable SBC initially        |  
| RAM              | Enough for PDFs and handwriting    |  
| Storage          | Internal flash plus microSD        |  
| Connectivity     | USB-C, optional Wi-Fi              |  
| Battery          | Rechargeable lithium battery       |  
| Navigation       | Touch and physical buttons         |  
| Operating system | Custom Linux-based interface       |  
We will compare e-paper and LCD experimentally rather than assume one is best.  
## 3\. Software design  
I envision a very simple interface.  
EDUCOPY  
Offline mode  
MY LEARNING SPACE  
Textbook Library  
English · Nepali · Mathematics · Science  
Subject Notebooks  
Your saved handwritten notes.  
Practice Book  
Unlimited reusable writing pages.  
My Documents  
PDFs, assignments and other files.  
## 4\. Development roadmap  
I would divide engineering into four milestones.  
| Milestone | What we build                          |  
| --------- | -------------------------------------- |  
| V0.1      | Reading textbooks and PDFs             |  
| V0.2      | Handwriting and digital notebooks      |  
| V0.3      | Subject management and file storage    |  
| V1.0      | Complete standalone educational device |  
We should validate the display, stylus latency, handwriting accuracy, battery life and durability before moving to a custom PCB.  
One more important point: textbooks must be legally licensed or openly available. The device can support importing educational content without requiring an internet connection.  
## 5\. Let's start with the display subsystem  
This is the most important hardware decision because it affects almost everything else: the processor, digitizer, battery, mechanical enclosure and software.  
I suggest investigating these three display technologies:  
  
E-paper  
Paper-like reading and low power.  
  
IPS LCD  
Colour, fast refresh and diagrams.  
  
Reflective LCD  
Worth investigating for sunlight visibility and lower power.  
  
Pen digitizer  
Handwriting input technology to evaluate alongside each display.  
My proposed next engineering task: Compare actual display modules and compatible digitizers, including their interfaces, availability, refresh rates, and development complexity.  
We are designing the product first. Cost reduction comes after we have a working architecture.
8. ####  
The device you're describing is called a digital paper tablet, also known as an e-note tablet or electronic writing tablet.  
And my recommendation is to use one display with a separate pen digitizer. The same screen will display textbooks, PDFs, and handwritten notes.  
You don't necessarily need a conventional finger-operated touchscreen. The important part is that the screen can detect a special stylus accurately.  
## How can we write on the display?  
There are two separate technologies working together:  
   1. Display: Shows the textbook, notes, and drawings.  
   2. Digitizer: Detects the stylus position and converts handwriting into digital strokes.  
## 1\. How the technology works  
  
[tabletpc.it](https://tabletpc.it/2015/02/26/wacom-feel-penabledemr-e-active-es-un-po-di-chiarezza-sui-nomi-delle-tecnologie/?utm%5Fsource=chatgpt.com)  
This technology is called EMR, or Electromagnetic Resonance.  
It works like this:  
   1. A sensor grid is placed underneath the display.  
   2. The grid generates an electromagnetic field.  
   3. A special stylus interacts with that field.  
   4. The sensor detects the pen's X and Y coordinates.  
   5. The processor converts those coordinates into handwriting.  
   6. The display shows the handwriting immediately.  
An interesting advantage: the EMR stylus can work without a battery.  
  
wacom.com  
+1  
## 2\. Examples of existing devices  
  
reMarkable 2  
E-paper, handwritten notes and PDF reading.  
  
BOOX Note Air  
E-paper reading and writing device.  
These demonstrate the technology we want to investigate, not the price target we want to copy.  
## 3\. My recommendation for EduCopy  
I would investigate this combination:  
## One screen, two functions  
  
[consumer.huawei.com](https://consumer.huawei.com/om/tablets/matepad-paper/?utm%5Fsource=chatgpt.com)  
Reading: E-paper display  
Writing: EMR digitizer and compatible stylus  
Processing: Linux-capable controller  
Storage: Local memory and microSD  
One caution: EMR digitizer modules and their controllers must be compatible with the selected display and processor. We cannot simply connect any stylus to any screen.  
Now, go ahead—I think you were about to explain something when you said "Let me..." I want to hear the rest of your idea before we finalize the architecture.  
Sources
9. ####  
Yes! In fact, the technology we are discussing already exists in commercial products. Amazon Kindle is one of the best examples of e-paper technology, and some Kindle models also support handwriting with a pen.  
This is encouraging for EduCopy: we aren't trying to invent an entirely new display. We're trying to combine existing technologies into a more affordable, education-focused device.  
## 1\. How does a Kindle work?  
  
  
  
  
8  
A Kindle has four main parts:  
   1. E-paper display: Displays text and images.  
   2. Processor: Opens books, handles menus and manages the display.  
   3. Storage: Stores books and other files.  
   4. Battery: Powers the processor and display controller.  
The interesting part is the screen.  
Unlike an ordinary LCD, an E Ink screen contains millions of tiny capsules with charged black and white pigment particles. Electrical signals move those particles to form letters and pictures.  
Once a page is displayed, the particles stay in position without continuous power. That's why a Kindle can retain a page while consuming very little energy. It also reflects surrounding light rather than shining light directly at your eyes.  
  
d1ergij2b6wmg5.cloudfront.net  
+2  
## 2\. Can you write on a Kindle?  
Yes, but there is an important difference between Kindle models.  
  
Kindle Paperwhite  
Primarily for reading. You can turn pages, highlight text and make typed notes, but it doesn't have the handwriting experience we want.  
  
Kindle Scribe  
This is much closer to EduCopy. It has a large e-paper screen and a stylus for handwritten notes and annotations.  
  
Engadget  
+1  
  
Kobo Elipsa 2E  
Particularly interesting because it supports handwriting directly on PDF pages and has separate digital notebooks.  
  
Reading Trolls  
+1  
  
BOOX Note Air5 C  
A more flexible e-paper tablet with Android, apps, PDF reading and stylus support. It also has a color display.  
  
YouTube  
+1  
## 3\. What does this mean for EduCopy?  
These products prove that reading and handwriting can work on one e-paper screen.  
But there is one important engineering challenge: we cannot just purchase an ordinary e-paper display module and connect a pen to it.  
We need a compatible display and digitizer assembly, a controller that can read the stylus coordinates, and software that combines the handwriting with the PDF.  
## 4\. How I would approach our prototype  
I suggest we study the Kindle Scribe and Kobo Elipsa 2E as our main references.  
Our first prototype should do three things:  
   * Open a textbook PDF.  
   * Let a student write directly on its pages using a stylus.  
   * Save the handwriting so it remains there when the student reopens the PDF.  
We don't need to invent the e-paper technology or the stylus technology ourselves. We need to integrate existing technologies and develop our own software.  
One thing worth remembering: commercial writing tablets are relatively expensive, so their existence proves technical feasibility, not that our target manufacturing cost is achievable.  
The next engineering decision is whether we can obtain a suitable e-paper display with a compatible pen digitizer as a development module. That is what I would investigate before designing a custom PCB.
10. ####  
I researched the current Kindle and similar digital notebook prices again, using Nepal's exchange rate as the reference.  
The most important finding is that a device capable of both reading textbooks and handwritten note-taking is significantly more expensive than an ordinary Kindle. The display and pen-digitizer assembly are major cost drivers.  
## 1\. Current market price comparison  
Prices checked December 31, 2026\. NPR conversions use approximately NPR 150.19 per US dollar, before import costs.  
  
Amazon Kindle  
# NPR 22,500  
US$149.99  
   * Basic reading  
   * No handwriting digitizer  
   * Compact e-paper display  
   [Amazon official lineup](https://www.aboutamazon.com/news/devices/which-kindle-to-buy?utm%5Fsource=chatgpt.com)  
  
Kindle Paperwhite  
# NPR 30,000  
US$199.99  
   * Larger reading display  
   * Front lighting  
   * No handwriting digitizer  
   [Specifications and prices](https://www.aboutamazon.com/news/devices/which-kindle-to-buy?utm%5Fsource=chatgpt.com)  
  
Kindle Scribe  
Closest reference  
# NPR 64,600  
Starting at US$429.99  
   * Large e-paper screen  
   * PDF reading  
   * Handwriting with stylus  
   * Saved notebooks  
   [Amazon Scribe specifications](https://www.aboutamazon.com/news/devices/kindle-scribe-new-features?utm%5Fsource=chatgpt.com)  
  
Kobo Elipsa 2E  
# About NPR 60,000  
US$399.99 reference price  
   * PDF reading  
   * Handwriting on documents  
   * Separate digital notebooks  
   [Product comparison](https://www.theverge.com/2024/12/24/24328079/kobo-elipsa-2e-sony-wh-ch720-deal-sale?utm%5Fsource=chatgpt.com)  
  
BOOX Go 10.3  
# About NPR 63,000  
US$419.99 for Gen II  
   * 10.3-inch monochrome display  
   * Stylus support  
   * 4 GB RAM and 64 GB storage  
   * Android-based software  
   [Official BOOX specifications](https://shop.boox.com/collections/all/products/go103gen2?utm%5Fsource=chatgpt.com)  
These are approximate conversions, not confirmed Nepal retail prices. Amazon does not officially sell Kindle devices in Nepal, so private imports may cost more.  
  
Quality Computer Pvt. Ltd.  
+1  
## 2\. What makes these devices expensive?  
Let's look at the architecture of a Kindle Scribe-like device.  
| Component            | Purpose                      | Cost importance |  
| -------------------- | ---------------------------- | --------------- |  
| E-paper panel        | Reading and displaying notes | Very high       |  
| EMR digitizer        | Detecting pen position       | Very high       |  
| Digitizer controller | Processing pen input         | High            |  
| Processor            | Running the operating system | Medium          |  
| RAM                  | Running software             | Medium          |  
| Storage              | Saving books and notes       | Low             |  
| Battery              | Power supply                 | Medium          |  
| PCB and enclosure    | Physical device              | Medium          |  
One important point: manufacturers generally don't publish the individual component costs. So I don't want to invent a BOM price without supplier quotations.  
## 3\. What should we actually build?  
I see three possible development approaches.  
Best for first prototype  
Option A – LCD + stylus digitizer  
  
[eet-china.com](https://www.eet-china.com/mp/a409681.html?utm%5Fsource=chatgpt.com)  
   * Ordinary LCD or TFT.  
   * Compatible touch or pen digitizer.  
   * Linux-capable development board.  
   * microSD storage.  
Advantage: Easier to develop and test.  
Option B – E-paper + EMR  
  
[store.bigme.vip](https://store.bigme.vip/es/products/b1051-black-and-white-e-ink-smart-tablet-with-300ppi?utm%5Fsource=chatgpt.com)  
   * Monochrome e-paper.  
   * EMR digitizer.  
   * Dedicated pen.  
   * Embedded processor.  
Advantage: Closest to our intended final product.  
Option C – Complete commercial device as reference  
  
[techradar.com](https://www.techradar.com/opinion/the-kindle-scribe-is-great-but-the-kobo-elipsa-2e-is-the-better-note-taking-tablet?utm%5Fsource=chatgpt.com)  
Buy an existing device and investigate its hardware, software architecture, display technology and writing experience.  
Advantage: We can understand the engineering challenges before developing our own hardware.  
## 4\. My recommendation  
I would choose Option A for our first working prototype, while researching Option B in parallel.  
We should not spend thousands of rupees developing a custom PCB before confirming that we can:  
   1. Open a textbook PDF.  
   2. Write directly on the PDF.  
   3. Save handwriting as digital strokes.  
   4. Reopen the PDF with handwriting intact.  
   5. Create separate notebooks for subjects.  
   6. Operate completely offline.  
Once that works, we can migrate to e-paper.  
## 5\. One important thing I want to investigate next  
I want to investigate the actual availability and pricing of 10-inch monochrome E Ink panels with compatible EMR digitizers, rather than complete Kindle-like products.  
That is potentially the most important purchasing decision in this project.  
The question I want to explore is whether we can purchase the display and digitizer separately, integrate them ourselves, and avoid paying for an expensive commercial tablet.  
That would give us much more control over the final hardware, manufacturing cost and software.  
View sources
11. ####  
Worked for 8s  
Absolutely. And I think we've now reached the most important part of the EduCopy project.  
Our goal is not to invent another Kindle. Our goal is to make the functionality of a Kindle Scribe available to students at a fraction of its price.  
I want us to approach this as a hardware-manufacturing and cost-optimization project, not simply a tablet-building project.  
Let's change our central question:  
How can we remove unnecessary costs while preserving the essential learning experience?  
The essential experience is:  
   * Read textbooks and PDFs.  
   * Write handwritten notes.  
   * Maintain separate notebooks for every subject.  
   * Practice mathematics and draw diagrams.  
   * Save everything locally.  
   * Work without an internet connection.  
   * Last throughout a school day on battery.  
Everything else is optional in the first version.  
## 1\. First discovery: the screen itself is a major cost problem  
I found some actual component listings.  
10.3-inch monochrome e-paper panel  
# US$85  
Approximately NPR 12,766  
  
[hackster.io](https://www.hackster.io/news/this-solves-the-biggest-problems-with-large-e-ink-screens-c3753b6dd644?utm%5Fsource=chatgpt.com)  
Listed by Seeed Studio. Panel only.  
[See the 10.3-inch display](https://www.seeedstudio.com/10-3inch-Monochrome-eInk-ePaper-Display-with-1404x1872-Pixels-p-6568.html?utm%5Fsource=chatgpt.com)  
Compatible display controller board  
# US$32.90  
Approximately NPR 4,942  
[See the controller board](https://www.seeedstudio.com/XIAO-ePaper-DIY-Kit-EE03-for-10-3-Monochrome-ePaper-Display.html?utm%5Fsource=chatgpt.com)  
Combined starting price  
# \~NPR 17,708  
Before shipping, import charges, pen digitizer, battery, processor and enclosure.  
This is an important discovery: buying a small quantity of e-paper components online is already expensive.  
  
ESP32-S3  
+1  
So I would not commit to a 10.3-inch e-paper display yet.  
## 2\. Five ways we can reduce the cost  
| Strategy              | Potential advantage            |  
| --------------------- | ------------------------------ |  
| Smaller display       | Less expensive screen          |  
| Lower resolution      | Potentially cheaper panel      |  
| LCD for first version | Cheaper development hardware   |  
| Alternative to EMR    | Avoid expensive pen technology |  
| Bulk manufacturing    | Better component pricing       |  
There is another interesting possibility: we may not need EMR at all.  
We can investigate resistive touch technology, which detects pressure from a stylus. It is less sophisticated, but could allow students to write without an expensive EMR digitizer.  
The trade-off is writing accuracy, palm rejection and screen quality.  
## 3\. A strategy I particularly want us to investigate  
Instead of manufacturing every component ourselves, we could investigate three supply models:  
   1. Component sourcing: Buy display panels, digitizers and processors separately, then assemble locally.  
   2. OEM partnership: Find an existing e-reader manufacturer that can supply a simplified device without unnecessary features.  
   3. Repurposed hardware: Investigate whether rejected, refurbished or surplus e-reader components can be reused safely and reliably.  
The second approach could be particularly interesting if we eventually want thousands of devices for students.  
## 4\. Our proposed development roadmap  
   1. Prototype  
   Make PDF reading, handwriting and saving work together.  
   2. Cost engineering  
   Compare LCD, e-paper, EMR, resistive touch and alternative components.  
   3. Supplier research  
   Request quotations for 10, 100, 1,000 and 10,000 units.  
   4. Pilot manufacturing  
   Assemble a small batch and test durability, battery life and usability with students.  
   5. Mass production  
   Optimize the design for affordable manufacturing and repair.  
## 5\. One thing I want us to remember  
We should not make the mistake of thinking that cheaper hardware automatically means cheaper education.  
Our device should also:  
   * Avoid mandatory subscriptions.  
   * Have no paid software lock-in.  
   * Support free educational PDFs.  
   * Be repairable rather than disposable.  
   * Work offline for years.  
   * Support Nepali and English.  
The real product is not an e-reader. It is an affordable replacement for the student's collection of textbooks and exercise notebooks.  
And I want us to keep that vision central throughout development.  
One question I'd like to settle as we start cost engineering:  
What eventual selling price would make EduCopy genuinely accessible to ordinary students in Nepal?  
For example, would you like us to work toward NPR 5,000, NPR 8,000, or NPR 10,000?  
We don't have to achieve it immediately. It gives us a target to engineer toward.  
View sources
12. ####  
I agree. Then let's not set an arbitrary selling price yet.  
I want to introduce a principle for this project:  
Minimum cost, maximum educational value, sustainable business.  
We need to make EduCopy affordable enough for ordinary students, but the project must also earn enough to manufacture the next batch, maintain software, repair devices and develop better versions.  
I would approach this differently from traditional electronics companies.  
## 1\. Design for affordability from the beginning  
Instead of designing an expensive device and trying to discount it later, we'll design every component around its contribution to the student's learning.  
| Feature          | Our decision                        |  
| ---------------- | ----------------------------------- |  
| Display          | Monochrome                          |  
| Reading          | PDF and textbooks                   |  
| Writing          | Digital pen                         |  
| Storage          | Local, expandable if economical     |  
| Internet         | Optional                            |  
| Operating system | Lightweight, preferably open source |  
| Audio            | Not necessary initially             |  
| Camera           | Not necessary                       |  
| Color            | Future upgrade                      |  
| Subscription     | None required                       |  
We should also avoid expensive features that don't directly improve studying.  
## 2\. Five cost-saving decisions I would investigate  
   1. Use the smallest practical screen. Perhaps 7.8 inches instead of 10.3 inches. We need to test whether textbooks remain comfortable to read.  
   2. Compare alternative writing technologies. EMR, active capacitive pens and resistive digitizers. We should compare their complete costs, not just the pen price.  
   3. Use an open-source operating system. Avoid licensing fees and unnecessary software.  
   4. Design one motherboard for all functions. Reading, writing, storage and file management should share the same processor.  
   5. Manufacture locally or partner with an OEM. Compare both options rather than assuming one is cheaper.  
## 3\. Make the business sustainable  
I would calculate the selling price like this:  
We don't need a huge profit margin. We need enough to keep improving the product and producing more devices.  
## 4\. Something I want to do differently  
I don't want us to immediately buy a Kindle Scribe, copy its architecture and spend a lot of money.  
I want us to investigate the cheapest viable components first, compare suppliers, and build a cost sheet.  
Our first major research project should be:  
   * E-paper display alternatives.  
   * Pen digitizer alternatives.  
   * Low-cost processor boards.  
   * Battery and storage.  
   * Manufacturing and assembly costs.  
   * Repair and replacement costs.  
Then we'll know where the money actually goes.  
## One important question  
Would you be open to making EduCopy modular?  
For example, the first version could have a basic black-and-white display and writing capability, while later versions could offer a larger display or color.  
That might let us sell a basic device at a lower price without making students pay for features they don't need.
13. ####  
Excellent. I think modular design could become one of EduCopy's biggest advantages.  
Rather than making one expensive device, we create a basic learning device that can be upgraded over time.  
## 1\. EduCopy modular architecture  
  
[newatlas.com](https://newatlas.com/mobile-technology/supernote-manta-eink-enote-tablet/?utm%5Fsource=chatgpt.com)  
I'd divide the device into five modules:  
| Module    | Function             | Upgrade possibility  |  
| --------- | -------------------- | -------------------- |  
| Display   | Read books and write | Larger screen, color |  
| Writing   | Detect pen movements | Better EMR digitizer |  
| Mainboard | Run software         | Faster processor     |  
| Storage   | Save books and notes | More memory          |  
| Battery   | Power the device     | Higher capacity      |  
The important thing is to make the modules replaceable without redesigning the entire device.  
## 2\. Three versions of EduCopy  
Version 1 · Basic  
EduCopy Essential  
  
[t.cj.sina.com.cn](https://t.cj.sina.com.cn/articles/view/6192937794/17120bb42020021lzx?from=tech&utm%5Fsource=chatgpt.com)  
   * Monochrome display  
   * PDF reader  
   * Handwriting  
   * Subject notebooks  
   * Offline storage  
   * Rechargeable battery  
   Our first product target.  
Version 2 · Advanced  
EduCopy Plus  
  
[ilenta.com](https://ilenta.com/news/tablet/news%5F39161.html?utm%5Fsource=chatgpt.com)  
   * Larger display  
   * Better writing experience  
   * More storage  
   * Improved battery  
Version 3 · Future  
EduCopy Color  
  
[newatlas.com](https://newatlas.com/mobile-technology/onyx-boox-note-air3-color-eink-tab-ultra-pro/?utm%5Fsource=chatgpt.com)  
   * Color e-paper  
   * Advanced learning tools  
   * Optional connectivity  
## 3\. One engineering decision matters enormously  
We should distinguish between two types of modularity:  
   * Internal modularity: Repair technicians can replace the display, battery, motherboard and digitizer.  
   * User modularity: Students can upgrade certain components themselves.  
I recommend internal modularity first. User-swappable modules can increase connectors, enclosure complexity and cost.  
## 4\. Let's establish our first engineering target  
I suggest we start with a cost-comparison exercise before selecting components.  
EduCopy Essential — initial design choices  
Screen size  
6-inch — cheapest and compact  
7.8-inch — middle ground  
10.3-inch — comfortable for textbooks  
Writing technology  
EMR — precise handwriting  
Any reliable low-cost stylus  
Cheapest workable technology  
Storage  
Expandable microSD  
Built-in storage  
Both  
Use these design choices  
My instinct is to prioritize a 7.8-inch screen, affordable reliable stylus technology and expandable storage.  
But we should let actual supplier prices and testing decide.  
The ultimate goal: a student should buy EduCopy once and use it for years, instead of repeatedly spending money on notebooks and copies.
14. ####  
# EduCopy Essential: component cost investigation  
Design under investigation Research date: December 31, 2026  
I've compared actual component listings, including e-paper panels, display controllers, processors and touch technology.  
My biggest finding is that the 7.8-inch e-paper display is likely to be our biggest cost obstacle. The writing technology is another major unknown.  
I'll use approximately NPR 150.19 per US dollar for comparison. These are international component prices, not confirmed delivered prices in Nepal.  
## 1\. Display: 7.8-inch versus cheaper alternatives  
  
Waveshare 7.8-inch E-Paper  
# \~NPR 9,000  
Raw panel, indicative Indian listing equivalent  
   * 1404 × 1872 resolution  
   * Approximately 300 PPI  
   * Monochrome  
   * Controller board required separately  
[View raw panel](https://evelta.com/7-8-inch-e-ink-raw-display/?utm%5Fsource=chatgpt.com)  
  
Waveshare 7.8-inch E-Paper HAT  
Expensive prototype option  
# \~NPR 22,077  
US$146.99  
   * Same 7.8-inch resolution  
   * IT8951 controller included  
   * USB, SPI and parallel interfaces  
   * Easier to prototype with  
[View display and controller](https://www.waveshare.com/7.8inch-e-paper-hat.htm?utm%5Fsource=chatgpt.com)  
  
Seeed Studio 7.5-inch E-Paper  
Cheaper display candidate  
# \~NPR 5,257  
US$35  
   * 800 × 480 resolution  
   * Monochrome  
   * Much lower pixel density  
   * Not ideal for dense textbook PDFs  
[View display](https://www.seeedstudio.com/7-5-Monochrome-ePaper-Display-with-800x480-Pixels-p-5788.html?utm%5Fsource=chatgpt.com)  
Sources: manufacturer and retailer listings.  
  
1404x1872 AM EPD FPC  
+3  
My conclusion: The 7.8-inch 300-PPI panel is much better for textbook reading, but we should investigate whether a lower-resolution 7–8-inch panel can still provide comfortable reading.  
I would not sacrifice readability just to save a few thousand rupees.  
## 2\. Writing technology: where can we save money?  
This is probably our most interesting engineering opportunity.  
  
A. Resistive touch  
Worth testing first  
# \~NPR 2,245  
US$14.95 for a 7-inch overlay example  
   * Works with a basic stylus.  
   * Detects X/Y position.  
   * Doesn't require an expensive EMR pen.  
   * Can be less precise and less pleasant for handwriting.  
[See Adafruit resistive overlay](https://www.adafruit.com/product/1676?gQT=2&utm%5Fsource=chatgpt.com)  
  
B. EMR digitizer  
Cost needs investigation  
Price: supplier quotation required  
   * Accurate handwriting.  
   * Battery-free compatible pen.  
   * Better palm rejection.  
   * Requires a sensor grid and controller.  
[How EMR technology works](https://penplusone.com/blogs/news/analysis-of-wacom-emr-electro-magnetic-resonance-pen-technology?utm%5Fsource=chatgpt.com)  
  
C. Capacitive stylus Price: supplier quotation required  
   * Simple and widely available.  
   * Can work with ordinary touchscreen technology.  
   * Basic rubber-tip styluses are inexpensive.  
   * Palm rejection and fine handwriting are difficult without additional hardware and software.  
One important technical warning: the resistive overlay listing is designed for a 7-inch TFT, not a 7.8-inch e-paper panel. It is a price reference, not a confirmed compatible part.  
We must test optical clarity, pressure, durability and touch-controller compatibility before choosing it.  
My recommendation: Prototype resistive writing first on an LCD. Test whether it is good enough for ordinary student notes. If it is, investigate a custom-sized resistive overlay for the final device.  
## 3\. Processor and storage  
  
Raspberry Pi Zero 2 W  
# \~NPR 2,253  
Official US$15 starting price  
   * Quad-core processor  
   * 512 MB RAM  
   * microSD support  
   * Linux development platform  
[Official specifications](https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/?pubDate=20260312&utm%5Fsource=chatgpt.com)  
  
16 GB microSD  
# NPR 550  
Listed Nepal retail price  
   * Books  
   * PDFs  
   * Handwritten notes  
   * Backups  
[Nepal component retailer](https://breadfruit.me/product-category/raspberry-pi/?category-view-mode=list&orderby=popularity&product%5Fcount=48&utm%5Fsource=chatgpt.com)  
For storage, I suggest:  
   * 8 GB onboard storage for the operating system and essential software.  
   * A microSD slot for textbooks and student documents.  
   * Optional larger microSD cards.  
This gives us both types of storage without requiring every student to buy a large memory card.  
One caution: the Raspberry Pi Zero 2 W is a development candidate, not necessarily our final production processor. Its 512 MB RAM may be restrictive for a polished PDF-reading interface.  
We should eventually investigate low-cost embedded ARM boards and custom system-on-module designs.  
## 4\. Preliminary component cost sheet  
Here is what we can calculate from the listings so far.  
| Component                     | Estimated NPR |  
| ----------------------------- | ------------- |  
| 7.8-inch raw e-paper          | 14,869        |  
| Display controller (separate) | Not confirmed |  
| Resistive overlay example     | 2,245         |  
| Raspberry Pi Zero 2 W         | 2,253         |  
| 16 GB microSD                 | 550           |  
| Battery and charging circuit  | Not confirmed |  
| Onboard storage               | Not confirmed |  
| Enclosure and PCB             | Not confirmed |  
Known component subtotal  
# NPR 19,917  
Raw panel + example resistive overlay + processor + microSD. This is not a working-device cost: controller, compatibility, battery and other parts are still missing.  
This tells us something important: buying individual retail components is not going to make our first device cheap.  
We need to get closer to manufacturer-level component sourcing.  
## 5\. Where I think our biggest opportunity lies  
I want to investigate three alternative approaches before we spend money.  
My preferred research direction  
Approach A: Find an OEM e-paper assembly  
Instead of purchasing a panel and controller separately, ask manufacturers for a complete monochrome display assembly with a compatible writing sensor.  
Potential advantage: lower integration costs and volume discounts.  
Approach B: Investigate refurbished e-reader components  
Explore surplus display assemblies, digitizers and motherboards from existing devices.  
Potential advantage: reuse existing engineering rather than reinventing it.  
Approach C: Investigate lower-cost LCD architecture  
Use an inexpensive LCD and a resistive writing layer for an affordable entry-level model.  
Potential advantage: cheaper and easier to prototype, although battery life will be worse than e-paper.  
## 6\. What I want to do next: manufacturer-level research  
Rather than guessing component prices, I would like to prepare an RFQ (Request for Quotation) and approach display manufacturers.  
We should request prices at different quantities:  
| Order quantity | Why we need it          |  
| -------------- | ----------------------- |  
| 1 unit         | Prototype               |  
| 10 units       | Initial testing         |  
| 100 units      | Pilot production        |  
| 1,000 units    | Early manufacturing     |  
| 10,000 units   | Mass-production pricing |  
Ask manufacturers for:  
   * 7.8-inch monochrome display pricing.  
   * Lower-cost 7-inch and 7.5-inch alternatives.  
   * Compatible resistive or other affordable writing digitizers.  
   * Display controller included versus separate.  
   * Complete display assembly pricing.  
   * OEM customization and volume discounts.  
I would not order the expensive 7.8-inch Waveshare HAT yet. Let's establish the best architecture first.  
## My proposed decision  
I want to keep the 7.8-inch screen as our preferred design, but not make it a fixed requirement.  
The most important thing is finding the cheapest combination that actually works for students.  
And there's one particularly important question for our engineering:  
Would you be comfortable with a student writing using a simple pressure-sensitive plastic stylus, without advanced pen features such as pressure levels or tilt?  
If yes, we might be able to eliminate a significant amount of digitizer complexity. We can add advanced handwriting technology to EduCopy Plus later.  
View sources
15. ####  
Ah, I think I understand what you're trying to say. You don't want to get stuck on the technology called E Ink just because Kindle uses it.  
You want a single physical writing and reading surface where:  
   * A student opens a textbook PDF.  
   * The PDF appears on the surface.  
   * They write directly over it using a pen.  
   * They can erase, highlight, draw and make notes.  
   * They save everything and return to it later.  
And when they aren't reading, the same surface becomes their notebook.  
That's the actual product requirement. We should choose whichever display technology makes this experience affordable.  
## 1\. There are two technologies worth comparing  
  
Electronic paper (E-paper)  
   * Excellent for reading.  
   * Very low display power consumption.  
   * Can display PDFs and handwriting.  
   * Slower screen updates.  
  
LCD display  
   * Can display PDFs.  
   * Supports fast handwriting.  
   * Easier to develop with.  
   * Uses more battery power.  
Both can deliver the experience we want. The display technology and the pen-detection technology are separate decisions.  
  
iTechGuides  
+2  
## 2\. My proposed architecture  
  
For EduCopy, we need:  
   1. Display panel.  
   2. Transparent pen-detection layer.  
   3. Display and touch controllers.  
   4. Processor.  
   5. Local storage.  
   6. Battery.  
   7. Stylus.  
The software will combine the PDF and handwriting into one saved document.  
## 3\. I want to correct one earlier assumption  
A cheap NPR 400 LCD writing pad is not the same as a computer display.  
It cannot normally display arbitrary PDF pages. It is designed to show pressure-generated marks, often without storing individual strokes.  
  
Toywink  
+1  
So we should not spend money trying to convert that product into a complete tablet unless we discover a genuinely useful way to reuse its technology.  
## 4\. One decision before we choose the hardware  
What should be our priority?  
Cheapest working display, whether LCD or e-paper  
E-paper for better reading and battery life  
LCD for easier development and faster writing  
Screen size  
7.8 inches  
10.3 inches  
Whichever size gives the lowest total cost while remaining usable  
Continue hardware design  
I want us to build something students can genuinely use every day, not just an interesting electronics experiment.  
View sources
16. ####  
If we make a tablet under 10,000, that is also the alternative of books and copies. So that is possible that that will be one of the fantastic thing we can do
17. ####  
I genuinely think this could become a meaningful product. And I want us to take the NPR 10,000 target seriously.  
Imagine a student spending NPR 10,000 once and getting a device that replaces a large collection of exercise books, carries textbooks for multiple subjects, and stores years of handwritten notes.  
That could make a real difference in education, especially for families who struggle with the recurring cost of school supplies.  
But there's an important distinction:  
We aren't trying to make a cheap tablet. We're trying to make the cheapest reliable educational tablet.  
That means we don't need gaming performance, cameras, premium speakers, or a fancy operating system. We need reading, writing, saving and learning.  
## 2\. Is NPR 10,000 actually achievable?  
Let's look at the Nepal market.  
  
Kivi iTab A1  
# NPR 8,065  
Advertised Daraz listing, 4 GB / 32 GB  
[View listing](https://www.daraz.com.np/tag/android-tablet/?utm%5Fsource=chatgpt.com)  
  
Great Asia TK-E720  
# NPR 9,699  
Advertised Daraz listing, 7-inch tablet  
[View listing](https://www.daraz.com.np/tablets/?utm%5Fsource=chatgpt.com)  
  
Blackview Link Mini  
# NPR 11,999  
Retailer listing, 3 GB / 32 GB  
[View specifications](https://infotechsnepal.com.np/mobile/tablet/?utm%5Fsource=chatgpt.com)  
These listings demonstrate that basic tablet hardware can approach our target. They do not establish that those devices offer accurate handwriting or the quality and warranty we need.  
  
Buy Latest Tablets (2026)  
+2  
## 3\. My biggest recommendation: don't invent the motherboard  
This could save us considerable development expense.  
We should investigate using an existing low-cost Android tablet reference design and customize:  
   * Remove cameras.  
   * Remove unnecessary sensors.  
   * Remove cellular connectivity.  
   * Simplify the enclosure.  
   * Keep Wi-Fi optional.  
   * Optimize the software for education.  
   * Include an affordable stylus.  
However, removing hardware does not automatically reduce the manufacturing price. We need an OEM willing to customize its existing design.  
## 4\. Our first target cost structure  
This is a proposed engineering budget, not a supplier quotation.  
EduCopy Essential — NPR 10,000 target  
# NPR 10,000  
Illustrative allocation for mass-production planning  
Display and writing layer  
NPR 3,500  
Processor, RAM and motherboard  
NPR 2,500  
Storage  
NPR 400  
Battery and charging  
NPR 800  
Enclosure and buttons  
NPR 700  
Assembly and testing  
NPR 500  
Warranty and development reserve  
NPR 1,000  
Packaging and logistics  
NPR 600  
Total NPR 10,000  
This is a cost ceiling to investigate, not a claim that the current components can meet it. Selling price and taxes may require a different budget.  
## 5\. What I would do next  
I would investigate two prototypes in parallel:  
   * Prototype A: Existing low-cost Android tablet + stylus + EduCopy software.  
   * Prototype B: Custom educational tablet using an OEM display and motherboard assembly.  
Prototype A proves the user experience. Prototype B explores how we can manufacture it affordably.  
And I would make one non-negotiable requirement: writing must be saved locally, not merely displayed temporarily.  
## 6\. Let's establish our product philosophy  
I want EduCopy to have three rules:  
   1. Students should not need to pay monthly to use their device.  
   2. Students should own their books and notes.  
   3. The device should be repairable and usable for several years.  
Our ambition is NPR 10,000 or less, but our real ambition is to keep pushing the cost down without making the product unreliable.  
The next useful step is to contact OEM manufacturers for quotations on a simplified 7–8-inch Android tablet with direct stylus writing. That will tell us whether our target is achievable at 100, 1,000 and 10,000 units.  
View sources
18. ####  
Okay, that will be fine. Investigate those two prototypes parallelly
19. ####  
Absolutely. Let's investigate both tracks in parallel, with the same goal: an affordable EduCopy device that can display textbooks and PDFs, let students write directly on the pages, and save their work locally.  
I'll compare them on real-world cost, handwriting quality, development effort, and how realistically each could reach a retail price below NPR 10,000\. I'll treat that as the target selling price, not just the cost of the parts.  
The two tracks are:  
   1. Prototype A — software-first: adapt an existing low-cost Android tablet and build the EduCopy experience on it.  
   2. Prototype B — hardware-first: investigate an OEM/custom tablet designed around EduCopy from the beginning.  
## 1\. Prototype A — adapt an existing Android tablet  
Fastest way to test EduCopy  
  
[kivonote.info](https://kivonote.info/?utm%5Fsource=chatgpt.com)  
What we would build  
   * Buy an affordable Android tablet.  
   * Install a custom EduCopy app.  
   * Add subject folders and a PDF textbook reader.  
   * Let students write and annotate on PDF pages.  
   * Add separate notebooks for each subject and an extra practice notebook.  
   * Save books and handwriting locally, with no internet required for normal use.  
Potential starting devices in Nepal  
  
Kivi iTab A1 — 7-inch  
Listed at NPR 8,065, with 4GB RAM and 32GB storage. The listing claims a one-year warranty, but it does not establish active-pen support.  
  
Daraz  
[View Nepal listing](https://www.daraz.com.np/products/kivi-itab-a1tablet-432gb-with-one-year-warranty-i121820907.html?utm%5Fsource=chatgpt.com)  
  
Great Asia TK-E720 — 7-inch  
Listed around NPR 9,699, with 2GB RAM and 32GB storage. Its listing says warranty is unavailable, so I would treat it as a test device rather than a student-ready product.  
  
Daraz  
[View Nepal listing](https://www.daraz.com.np/products/great-asia-tk-e720-kids-tablet-android-13-7-touch-screen-quad-core-processor-2gb-ram-32gb-storage-dual-cameras-i146418589.html?utm%5Fsource=chatgpt.com)  
The biggest risk: handwriting. A basic capacitive stylus often behaves like a finger. It may not support palm rejection, pressure sensitivity, or accurate writing. We must test this before choosing a tablet.  
  
iTechGuides  
+1  
My approach would be to test the software and the writing experience separately. We shouldn't spend time polishing an app until we know students can comfortably write on the screen.  
## 2\. Prototype B — custom OEM EduCopy tablet  
More difficult, but better long-term cost potential  
  
[m.made-in-china.com](https://m.made-in-china.com/product/7-Inch-1024X600-IPS-Tablet-Without-Battery-Custom-Tablet-Android-Mt8168-Sc9863-Embedded-Into-Customers-Device-2029893065.html?utm%5Fsource=chatgpt.com)  
Here, we approach manufacturers who already produce tablets and ask them to adapt an existing design.  
What we would request  
   * 7.8-inch preferred display, or the closest affordable standard size.  
   * LCD touchscreen initially, with e-paper kept as a comparison.  
   * Stylus input suitable for handwriting.  
   * 2GB RAM as a starting point, subject to software testing.  
   * 32GB internal storage and microSD expansion.  
   * Battery and charging system.  
   * Durable, repairable enclosure.  
   * EduCopy software pre-installed.  
   * Wi-Fi optional; core reading and writing must work offline.  
What current supplier listings suggest  
| Supplier listing      | Advertised price | Important detail              |  
| --------------------- | ---------------- | ----------------------------- |  
| 7-inch OEM tablet     | US$24.63–27.55   | MOQ 500; stylus not confirmed |  
| 7-inch custom tablet  | US$48–50         | MOQ 2,000–10,000              |  
| 7-inch Android tablet | US$48.50–49      | MOQ 1,000                     |  
Sources: [7-inch OEM tablet listing](https://desoon.en.made-in-china.com/product-group/rbVTzYdUYPWi/Tablet-PC-catalog-2.html?utm%5Fsource=chatgpt.com), [Custom tablet listing](https://szpretech.en.made-in-china.com/product/wQVRnfdPsmkI/China-Custom-7-Inch-Tablet-WiFi-Without-SIM-Tablet-PC-Touch-Screen-LCD-Open-Frame-Tablet-PC-Android-ODM.html?utm%5Fsource=chatgpt.com), and [Another OEM listing](https://www.sourcingai.com/smart-products/smartcn/china-oem-odm-manufacturer-7-inch-android-16-unisoc-t310-quad-core-1024-600ips-tablet-pc-xcuIUEYmpNzF?utm%5Fsource=chatgpt.com).  
  
page 2.  
+2  
These are advertised supplier prices, not confirmed quotations. They do not prove that a compatible writing digitizer is included. Shipping, taxes, customization, quality testing, warranty, and distribution would add costs.  
One supplier worth contacting for a future e-paper comparison is Viewlink Technology. Its [OEM/ODM page](https://www.viewlinktech.com/oem-odm?utm%5Fsource=chatgpt.com) describes e-paper reader and writing-device development. I would not assume its products fit our price target.  
## 3\. How the two prototypes compare  
| Factor                      | Prototype A       | Prototype B       |  
| --------------------------- | ----------------- | ----------------- |  
| First working demo          | Faster            | Slower            |  
| Initial investment          | Lower             | Higher            |  
| Software testing            | Excellent         | Excellent         |  
| Hardware control            | Limited           | Greater           |  
| Custom handwriting hardware | Limited by tablet | Can be specified  |  
| Long-term cost optimization | Limited           | Better potential  |  
| Manufacturing at scale      | Not ideal         | Intended for this |  
## 4\. The parallel investigation plan  
I would run these as two independent workstreams, so neither blocks the other.  
   1. A — Build the software demonstration  
   Obtain a suitable Android tablet, test stylus compatibility, and build the basic EduCopy interface: books, PDF annotation, subject notes, extra notebook, and local saving.  
   2. B — Request manufacturer quotations  
   Contact several OEMs with the same specification. Ask for prices at 100, 500, 1,000, and 5,000 units, plus samples, stylus options, warranty, and shipping to Nepal.  
   3. Compare the actual writing experience  
   Test handwriting accuracy, palm rejection, latency, PDF readability, battery life, and durability. A cheap device that students cannot write on comfortably is not a successful EduCopy.  
   4. Calculate the real retail cost  
   Include manufacturing, freight, import costs, assembly, repairs, warranty, distribution, and a sustainable margin.  
## 5\. The most important question for OEM manufacturers  
We should not simply ask, "How much does a 7-inch tablet cost?"  
We should ask:  
> How much does a complete 7–8-inch educational tablet cost when it can display PDFs and support reliable handwriting directly on the screen, including a compatible stylus and the required digitizer?  
That distinction is essential. A cheap tablet without proper pen input is not the product we are trying to create.  
My current assessment: Prototype A is the quickest way to prove that students can actually use EduCopy instead of textbooks and exercise books. Prototype B is the route to investigate for a purpose-built product and a lower cost at scale. Neither has yet demonstrated a complete device at under NPR 10,000.  
I can take the next step by preparing a manufacturer-ready technical specification and quotation request for Prototype B, while defining the exact tests and software features for Prototype A.  
If you want, I can:  
   * Prepare specs and RFQ for Prototype B  
   * Develop and test EduCopy app on Prototype A tablets  
   * Define criteria and plan for parallel prototype comparison  
View sources
