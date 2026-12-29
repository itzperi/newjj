import type { SourceKey } from './sources.ts';

// One entry per town page. A page goes live only when src/config/site.ts lists a contractor for it.
// Before you release a town, add a finished shed in src/data/projects.ts if there is one, and check every fact again.
export type Section = { h: string; p?: string[]; ul?: [string, string][]; table?: { head: string[]; rows: string[][]; note: string }; link?: [string, string] };
export type Town = {
  place: string; towns: string; title: string; description: string; answer: string; sizes: number[];
  sections: Section[]; drivers: [string, string][]; visit: string;
  warehouse: string; peb: string; roofing: string; fabrication: string;
  questions: [string, string][]; from: SourceKey[]; related: string[];
};
const book = "From SIPCOT's information handbook, updated August 2023. Ask SIPCOT for today's extent and free plots.";

export const towns: Record<string, Town> = {
  hosur: {
    place: 'Hosur', towns: 'Hosur, including the SIPCOT Phase I and II area. For Shoolagiri, Bargur and Krishnagiri, ask and we will tell you early if we can take the job',
    title: 'Factory Shed Construction in Hosur: Cost and Contractor',
    description: 'Factory shed construction in Hosur for auto, EV and electronics units. See guide costs by size, crane planning, plot checks and who builds the shed.',
    answer: 'Hosur Shed Works takes on factory shed construction in Hosur, mostly from 5,000 to 50,000 sq ft. A 10,000 sq ft steel shed costs about ₹90 lakh to ₹1.2 crore at published Chennai rates, before foundation and floor. Tell us your machines, crane and plot, and we arrange a site visit and written quote.',
    sizes: [5000, 10000, 20000],
    sections: [
      { h: 'Which factories build in Hosur?', p: [
        "Hosur's factories feed large vehicle makers. The Krishnagiri district export plan says general engineering in the district is mostly in Hosur, where many ancillary units supply the auto sector in Hosur, Ranipet and Bengaluru. It names TVS Motor, Ashok Leyland, Titan and Exide among the large companies in the district.",
        'So most sheds here have to suit a supplier: steady material flow, clean checking areas, and room for the next order.' ] },
      { h: 'What should an auto, EV or electronics shed plan for?', ul: [
        ['Auto parts and machining', 'Decide the crane before the steel is designed, even if you buy the crane later. Keep one clear path from raw material to dispatch.'],
        ['EV parts and assembly', 'Plan power early, because testing and charging can add a large load. Keep battery storage apart from the line, and ask your fire consultant about it before the layout is fixed.'],
        ['Electronics', 'Dust and heat matter more than lifting. Allow for a ceiling, insulation, air conditioning ducts and a sealed floor, and tell the engineer about their weight.'] ] },
      { h: 'Should I make the shed crane-ready now?', p: [
        'If a crane is likely within a few years, yes. The columns, brackets and footings have to be designed for it. Adding them later can mean strengthening the frame while you are in production.',
        'At published rates, the stronger frame for a 5 to 10 tonne crane adds about ₹100 to ₹180 per sq ft. That does not include the crane.' ], link: ['/factory-shed-with-crane/', 'How to plan a shed with a crane'] },
      { h: 'Which SIPCOT parks are near Hosur?', table: { head: ['Park, Krishnagiri district', 'Extent'], rows: [['Hosur Phase I and II', '2,093 acres'], ['Shoolagiri Phase I', '1,022 acres'], ['Bargur, including the SEZ', '1,379 acres'], ['Kurubarapalli Phase I and II', '196 acres']], note: book },
        p: ['All four parks are in Krishnagiri district.', 'SIPCOT also lists a 1,918-acre Shoolagiri expansion and a 1,441-acre Nagamangalam park as upcoming. We are not part of SIPCOT and do not sell or allot plots.'], link: ['/shed-on-new-sipcot-plot/', 'Building on a new SIPCOT plot'] },
      { h: 'What do we check on a Hosur plot?', ul: [
        ['Soil', 'Get a soil test. Hard rock near the surface makes digging slow, and filled ground may need deeper footings.'],
        ['Slope', 'Get a level survey. Cutting and filling a sloping plot can cost more than people expect.'],
        ['Trailer access', 'Long steel parts arrive on trailers. We look at road width, turns, the gate and overhead wires.'],
        ['Lifting space', 'The erection crane needs firm, clear ground beside the shed.'],
        ['Older estates', 'On a built-up plot, check what is already there, where the drains run and whether the next building leaves room to lift steel.'] ] },
    ],
    drivers: [['Size', 'A bigger shed costs less per sq ft, because design, transport and site set-up are spread over more area'], ['Crane', 'Adds stronger columns, brackets, rails and footings'], ['Clear height', 'Taller columns and walls use more steel and sheet'], ['Heat and dust control', 'Insulation, ceilings and sealed floors for electronics add to the shell price'], ['Ground', 'Rock, filled soil or a slope changes the foundation cost'], ['Working plot', 'Building beside a running factory limits lifting hours and storage space']],
    visit: 'Soil, slope, trailer route, power line and lifting space are checked on your Hosur plot.',
    warehouse: 'Supplier stores and warehouses in Hosur need the same plot checks, plus truck turning space and a floor designed for your racks.',
    peb: 'Many "PEB manufacturers" listed for Hosur are fabricators, dealers or contractors. We are not a manufacturer. Ask any supplier who designs the frame, where the steel is made and who puts it up.',
    roofing: 'Our Hosur contractor also takes on roof work.', fabrication: 'Our Hosur contractor also takes on steel fabrication.',
    questions: [
      ['Who builds factory sheds in Hosur for you?', 'JVP Builders, a contractor in our network. It has the same owner as this site, so compare its quote with others before you decide.'],
      ['When will I get a price?', 'After a call and a site visit. We need your size, height, crane, plot and start date. The ranges on this page are only for planning your budget.'],
      ['Can I build on farm land near Hosur?', 'Not until its approved use allows a factory. Ask DTCP about the land use before you pay for the plot.'],
      ['Does a Bengaluru contractor need to know Tamil Nadu rules?', 'Someone on the team must. Hosur is close to Bengaluru, but approvals come from Tamil Nadu offices.'],
    ],
    from: ['deepika', 'metaltree', 'krishnagiriPlan', 'sipcotBook', 'sipcotSoon', 'dtcp'],
    related: ['/factory-shed-cost-tamil-nadu/', '/factory-shed-with-crane/', '/shed-quote-checklist/', '/factory-shed-construction-shoolagiri/'],
  },

  krishnagiri: {
    place: 'Krishnagiri', towns: 'Krishnagiri, Bargur and Pochampalli',
    title: 'Factory Shed Construction in Krishnagiri: Plan and Cost',
    description: 'Factory shed construction in Krishnagiri, Bargur and Pochampalli for granite, food processing and storage units, with guide costs and plot checks.',
    answer: 'Hosur Shed Works takes on factory shed construction in Krishnagiri, Bargur and Pochampalli, mostly from 5,000 to 50,000 sq ft. Granite, food and storage units need very different floors, drains and doors, so start with what you will process. We arrange the site visit, the contractor and a written quote.',
    sizes: [5000, 10000, 15000],
    sections: [
      { h: 'What do Krishnagiri factories need from a shed?', p: ['The district export plan lists food processing, granite processing and general engineering among the main sectors here. It also reports about 265 granite quarries. Each kind of work asks for a different building.'], table: { head: ['Your work', 'Plan the shed around'], rows: [['Granite cutting and polishing', 'Slab weight and lifting, water and slurry drains, a floor that stands constant wetting'], ['Mango pulp and other food', 'Washable walls and floors, falls to drains, steam and heat outlets, separate raw and packed areas'], ['Storage', 'Clear height for stacks, truck turning, a dry floor and few inside columns'], ['General engineering', 'Machine footings, crane allowance and a straight material path']], note: 'Our planning notes. Your process engineer should confirm them for your machines.' } },
      { h: 'Which industrial areas are in the district?', table: { head: ['Park', 'Extent'], rows: [['Bargur, including the SEZ', '1,379 acres'], ['Kurubarapalli Phase I and II', '196 acres'], ['Hosur Phase I and II', '2,093 acres'], ['Shoolagiri Phase I', '1,022 acres']], note: book }, p: ['SIPCOT lists a 1,441-acre park at Nagamangalam as upcoming. For a first building on newly allotted land, read our Shoolagiri page.'], link: ['/factory-shed-construction-shoolagiri/', 'First factory on a new plot'] },
      { h: 'How do we handle slabs, slurry and wet floors?', ul: [['Lifting', 'Give us the weight of your largest block or slab and where it is picked up. That decides whether the crane stays outside, inside or both.'], ['Drains', 'Set floor slopes, channels and settling tanks before the floor is cast. Cutting drains later is slow and dusty.'], ['Rust', 'Steel near spray needs a better paint system and base plates kept above the wet floor.'], ['Yard', 'Heavy trailers need a strong yard as well as a strong shed floor.']] },
    ],
    drivers: [['Wet process', 'Drains, slopes, tanks and better paint add to the price'], ['Slab or block weight', 'Decides crane size, floor strength and yard strength'], ['Hygienic finish', 'Food units need washable walls, ceilings and floors'], ['Distance from the main road', 'Long trailers need width and turning space on village roads'], ['Rocky ground', 'Can slow digging but may allow smaller footings. A soil test decides'], ['Size', 'A bigger shed costs less per sq ft']],
    visit: 'Rock, levels, water supply, drain outlets and the trailer route are checked on your plot.',
    warehouse: 'Storage units near the highway need clear height, truck turning space and a dry floor above the outside ground level.',
    peb: 'A PEB frame suits wide granite and storage bays. Compare suppliers on design, steel weight and paint system, not only the rate.',
    roofing: 'Our contractor here also takes on roof work.', fabrication: 'Our contractor here also takes on steel fabrication.',
    questions: [['Do you build in Bargur and Pochampalli?', 'You can send an enquiry for both. We confirm the contractor before we share your details.'], ['Can a granite unit use an open-sided shed?', 'Sometimes, if noise, dust and rain allow it. Ask your pollution consultant first, because an open side makes both harder to control.'], ['Can I start with one bay?', 'Yes. Have the end frame designed for the next bay, and keep that side free of tanks and transformers.']],
    from: ['krishnagiriPlan', 'sipcotBook', 'sipcotSoon', 'deepika'],
    related: ['/factory-shed-construction-hosur/', '/factory-shed-construction-shoolagiri/', '/warehouse-construction/', '/factory-shed-cost-tamil-nadu/'],
  },

  shoolagiri: {
    place: 'Shoolagiri', towns: 'Shoolagiri, including the SIPCOT industrial park',
    title: 'Factory Shed Construction in Shoolagiri: First Factory',
    description: 'Building your first factory shed on a Shoolagiri plot? Plan levels, access, power and phased bays, and see guide costs before you ask for a quote.',
    answer: 'Hosur Shed Works takes on factory shed construction in Shoolagiri, mostly for owners building a first factory on a new plot. Sort out levels, road access, drainage and power before the steel is ordered. You can build the first bays now and add more later, if the design allows for it from the start.',
    sizes: [5000, 10000, 20000],
    sections: [
      { h: 'What is different about a new plot?', p: ['An old estate already has roads, drains, power and neighbours to learn from. On newly opened land you may be the first to dig. That makes the first month of checks worth more than a quick price.'], ul: [['Levels', 'Survey the whole plot, not just the shed area. Set the floor level against the road and the storm drain.'], ['Cut and fill', 'Ask for the cost as its own line. Footings on fill need the engineer\'s decision after a soil test.'], ['Access', 'Check that a long trailer can reach the gate during construction, not only after the park road is finished.'], ['Construction power and water', 'Agree who arranges both. A generator and tankers cost money every day.'], ['Permanent power', 'Apply early with your real load. The building can be ready before the supply is.']] },
      { h: 'How do I build in phases?', ul: [['Phase 1', 'Build the bays you need for the first order. Finish the office, power room and drains so they will not block the next phase.'], ['End frame', 'Ask the engineer to design it to carry the next bay, and leave the bolt holes ready.'], ['Later bays', 'Keep one end of the plot free, with a route for the lifting crane that does not cross your production area.'], ['Your allotment order', 'Ask SIPCOT how much you must build in the first phase, and get the answer in writing.']], link: ['/factory-shed-extension/', 'Adding bays while the factory runs'] },
      { h: 'How large is the Shoolagiri industrial area?', table: { head: ['Park', 'Extent'], rows: [['SIPCOT Shoolagiri Phase I', '1,022 acres, 2023 handbook'], ['Shoolagiri expansion, listed as upcoming', '1,918 acres, seen 29 December 2026']], note: 'Both figures are from SIPCOT. We are not part of SIPCOT, and we do not sell or allot plots.' }, link: ['/shed-on-new-sipcot-plot/', 'Steps from SIPCOT allotment to handover'] },
    ],
    drivers: [['Cut and fill', 'A sloping plot can need a lot of earthwork before the first footing'], ['Phasing', 'Designing for later bays costs a little now and saves much more later'], ['Site power and water', 'Temporary supply is a daily cost on new land'], ['Access road', 'If trailers cannot reach the plot, steel has to be shifted twice'], ['Compound and drains', 'New plots need walls, a gate, culverts and rainwater drains as well as a shed'], ['Size', 'A bigger first phase costs less per sq ft']],
    visit: 'Levels, fill, drain outlets, the trailer route and the nearest power line are checked on your plot.',
    warehouse: 'A warehouse on a new plot needs its yard and gate levels fixed together with the dock height.',
    peb: 'PEB suits phased building because bays repeat. Ask each supplier to show the later bays on the first drawing.',
    roofing: 'Our contractor here also takes on roof work.', fabrication: 'Our contractor here also takes on steel fabrication.',
    questions: [['Who can build a shed on a new Shoolagiri SIPCOT plot?', 'Any contractor you choose, once your approvals are in place. We suggest one from our network and name them before you share details with them.'], ['Can I order steel before the soil test?', 'It is a risk. The soil decides the footings, and the footings fix the bolt positions and floor level.'], ['How far ahead should I ask for a price?', 'As soon as you have the plot drawing. A guide price helps your loan and layout, and the firm quote follows the site visit.']],
    from: ['sipcotBook', 'sipcotSoon', 'sipcotOrder', 'deepika'],
    related: ['/shed-on-new-sipcot-plot/', '/factory-shed-construction-hosur/', '/factory-shed-cost-tamil-nadu/', '/factory-shed-construction-krishnagiri/'],
  },

  ranipet: {
    place: 'Ranipet', towns: 'Ranipet and Vellore',
    title: 'Factory Shed Construction in Ranipet and Vellore',
    description: 'Factory shed construction in Ranipet and Vellore for leather and engineering units: rust protection, ventilation, drains and effluent layout, with costs.',
    answer: 'Hosur Shed Works takes on factory shed construction in Ranipet and Vellore for leather, chemical and engineering units. Wet and chemical work attacks steel, so plan paint, airflow, drains and effluent tanks together with the frame. Engineering units should fix the crane and machine footings first. We arrange the contractor, visit and written quote.',
    sizes: [5000, 10000, 20000],
    sections: [
      { h: 'What is made in Ranipet?', p: ["The district website describes a strong industrial base in leather, chemicals, engineering and automobile components. The district export plan names SIPCOT Ranipet as an engineering cluster and says engineering units in the area mainly serve BHEL.", 'These two groups, leather and engineering, need almost opposite sheds.'] },
      { h: 'How do I protect a leather unit from rust?', ul: [['Paint system', 'Ask for the surface cleaning method, the number of coats and the total thickness in writing. "Painted" is not a specification.'], ['Column bases', 'Raise them on concrete above the wash-down level, so water and salt do not sit on the steel.'], ['Sheets and screws', 'Choose sheet coating and fasteners for the wet areas, not one grade for the whole shed.'], ['Condensation', 'Warm wet air drips from a cold roof. Ventilation and insulation both help.'], ['Checks', 'Leave space to reach and repaint the steel near drums and tanks.']] },
      { h: 'Where should drains and effluent go?', p: ['Draw the wet line first. Put drums, channels, screens and tanks in one direction, and keep them away from finishing, packing and the office. Leave room for the treatment plant and its trucks before you fix the shed size.', 'Tanneries face strict discharge rules. Ask TNPCB and your effluent consultant what applies before you finalise the layout.'] },
      { h: 'What do engineering units need?', ul: [['Crane', 'Give capacity, hook height and the heaviest lift position.'], ['Machine footings', 'Large presses and rolls need their own foundation, separate from the slab.'], ['Welding fumes', 'Plan roof vents and side openings, so fumes do not drift to machining.']], link: ['/factory-shed-with-crane/', 'Planning a shed with a crane'] },
      { h: 'How big are the industrial parks?', table: { head: ['Park', 'Extent'], rows: [['SIPCOT Ranipet Phase I and II, including the SEZ', '1,421 acres']], note: book } },
    ],
    drivers: [['Corrosion', 'A better paint system and coated sheets cost more now and less over the life of the shed'], ['Ventilation', 'Ridge vents, louvres and exhaust fans add to the shell price'], ['Drains and pits', 'Floor channels and lined pits must be built with the slab'], ['Crane', 'Engineering bays need stronger columns and footings'], ['Effluent area', 'Tanks and their roof are often missed in the first budget'], ['Size', 'A bigger shed costs less per sq ft']],
    visit: 'Soil, old drains, chemical residue on reused land, the effluent outlet and access are checked on your plot.',
    warehouse: 'Finished leather needs a dry store away from the wet end. Raw hide and chemical stores need their own floors and airflow.',
    peb: 'PEB frames use thinner steel sections than heavy conventional frames, so the paint system matters more in a wet shed. Ask every supplier for it in writing.',
    roofing: 'Our contractor here also takes on roof work, including rusted sheets.', fabrication: 'Our contractor here also takes on steel fabrication.',
    questions: [['Which contractor builds leather-unit sheds in Ranipet?', 'Ask to see a wet-process shed that is at least three years old, because rust shows with time. We name our contractor in your quote.'], ['Is concrete better than steel for a tannery?', 'It can be for the wet end. Some units use concrete columns there and a steel roof above. Ask the engineer to price both.'], ['Do you cover Vellore?', 'You can send an enquiry for Vellore. We confirm the contractor before we share your details.']],
    from: ['ranipetSite', 'ranipetPlan', 'sipcotBook', 'tnpcb', 'deepika'],
    related: ['/factory-shed-cost-tamil-nadu/', '/peb-shed-construction/', '/shed-quote-checklist/', '/industrial-roofing/'],
  },

  perundurai: {
    place: 'Perundurai', towns: 'Perundurai and Erode',
    title: 'Factory Shed Construction in Perundurai and Erode',
    description: 'Factory shed construction in Perundurai and Erode for textile and processing units: heat, humidity, wide bays and drains, with guide costs by size.',
    answer: 'Hosur Shed Works takes on factory shed construction in Perundurai and Erode, mainly for textile and processing units. Looms and stitching lines need wide bays and even light. Dyeing and finishing need steam outlets, drains and rust protection. We arrange the site visit, the contractor and a written quote for your process.',
    sizes: [10000, 20000, 30000],
    sections: [
      { h: 'What is made around Perundurai?', p: ['Textiles lead. The Erode district export plan lists textiles as the main activity at SIPCOT Perundurai, which it says has 299 plots, all allotted. It also shows SIPCOT Ingur with 27 plots, again for textiles, and lists food processing and engineering at Perundurai.', 'Because the plan shows the Perundurai plots as allotted, much of the work here is likely to be extension, rebuilding or a plot bought from another holder. Ask SIPCOT what is free today.'] },
      { h: 'How do heat and humidity change the shed?', ul: [['Weaving and knitting', 'Yarn breaks when the air is too dry. Humid air needs a tight, insulated roof, so it does not drip on cloth.'], ['Dyeing and finishing', 'Steam must leave at the roof. Put ridge vents above the machines and keep cloth storage away from them.'], ['Stitching and packing', 'People need steady light and moving air. North-side roof lights cut glare and heat.'], ['Lint', 'Avoid ledges and open sections above machines, because lint settles there and is a fire risk.']], link: ['/textile-garment-factory-shed/', 'Planning a textile or garment shed'] },
      { h: 'Why do bay sizes matter here?', p: ['Bring your loom or machine layout before you choose the width. A column in the wrong place can cost you a full row. One line of inside columns may lower the steel cost, but only if it falls in a walkway.'] },
      { h: 'How big is the industrial park?', table: { head: ['Park', 'Extent'], rows: [['SIPCOT Perundurai, including the SEZ', '2,623 acres']], note: book } },
    ],
    drivers: [['Bay width', 'Wider clear bays need heavier rafters'], ['Insulation', 'Needed to hold humidity and stop dripping'], ['Steam and vents', 'Ridge vents and exhaust fans over dyeing and finishing'], ['Wet floors and drains', 'Channels, slopes and coated steel for processing units'], ['Compressor, boiler and panel rooms', 'Separate rooms are often missed in the first price'], ['Size', 'A bigger shed costs less per sq ft']],
    visit: 'Soil, drain outlets, boiler position, power supply and trailer access are checked on your plot.',
    warehouse: 'Yarn and fabric stores need a dry floor, clear stacking height and distance from boilers and dyeing.',
    peb: 'PEB suits wide loom halls. Ask each supplier to show duct, light and cable loads on the design, because they hang from the roof steel.',
    roofing: 'Our contractor here also takes on roof work.', fabrication: 'Our contractor here also takes on steel fabrication.',
    questions: [['Who builds textile sheds in Perundurai or Erode?', 'Ask any contractor for a textile shed you can visit during a working shift. We name ours in your quote.'], ['Can you extend a mill without stopping it?', 'Often most of it can keep running. New bays go up outside the old end wall, which is opened last. Dust and lint control must be planned.'], ['Do you cover Erode town?', 'You can send an enquiry for Erode. We confirm the contractor before we share your details.']],
    from: ['erodePlan', 'sipcotBook', 'deepika'],
    related: ['/textile-garment-factory-shed/', '/factory-shed-extension/', '/factory-shed-cost-tamil-nadu/', '/warehouse-construction/'],
  },

  coimbatore: {
    place: 'Coimbatore', towns: 'Coimbatore',
    title: 'Factory Shed Construction in Coimbatore for Workshops',
    description: 'Factory shed construction in Coimbatore for foundries, pump makers and engineering workshops: heat, dust, crane loads and guide costs by shed size.',
    answer: 'Hosur Shed Works takes on factory shed construction in Coimbatore for foundries, pump makers and engineering workshops. Fix the furnace, crane and dust collection before the frame, because they decide the height, roof vents and footings. We arrange the contractor and site visit, and you get a written quote with each item shown.',
    sizes: [5000, 10000, 20000],
    sections: [
      { h: 'Why are Coimbatore sheds different?', p: ['Metal work comes first here. A Bureau of Energy Efficiency study of the Coimbatore foundry cluster counted about 410 small units, and the district export plan says the city makes a large share of India\'s motors and pumps. Those trades bring heat, sand, vibration and heavy lifting into fairly small buildings.'] },
      { h: 'What does each trade need?', table: { head: ['Your work', 'Plan the shed around'], rows: [['Foundry', 'High roof with continuous ridge vents above melting, dust collection, and a crane kept clear of furnace heat'], ['Pump and motor assembly', 'A test area with water tanks and drains, light cranes, clean stores'], ['CNC and machining', 'Vibration-free machine footings, oil-proof floor, steady temperature'], ['Fabrication', 'Crane coverage to the gate, welding fume outlets, a strong yard']], note: 'Our planning notes. Your engineer should confirm them for your machines.' }, link: ['/foundry-workshop-shed/', 'Foundry and workshop sheds'] },
      { h: 'How do I build on a tight city plot?', ul: [['Lifting', 'Check whether a mobile crane can stand on the plot or must work from the road.'], ['Neighbours', 'Noise, dust and smoke outlets need planning near homes. Ask TNPCB what applies at your address.'], ['Height', 'Going up with a mezzanine may cost less than buying land, if the floor load and exits work.'], ['Moving in stages', 'Shift one line at a time, so you never stop supplying customers.']] },
    ],
    drivers: [['Heat', 'Roof height, vents and heat-resistant areas around furnaces'], ['Dust and sand', 'Collection ducts load the frame and take floor space'], ['Crane duty', 'A crane used all day needs a stronger design than one used twice a week'], ['Vibration', 'Hammers and presses need separate footings'], ['Tight plots', 'Night lifting, small trucks and little storage slow the job'], ['Size', 'A bigger shed costs less per sq ft']],
    visit: 'Soil, neighbours, power load, crane standing area and truck hours are checked on your plot.',
    warehouse: 'Pump and motor stores need strong floors, because castings are heavy even in low stacks.',
    peb: 'Coimbatore has many PEB makers and dealers, so you will get several prices. Send all of them the same crane, vent and duct loads. If not, the prices cannot be compared.',
    roofing: 'Our contractor here also takes on roof work.', fabrication: 'Our contractor here also takes on steel fabrication.',
    questions: [['Which contractors build foundry sheds in Coimbatore?', 'Ask for a foundry shed they finished, and speak to its owner about heat and dust in summer. We name our contractor in your quote.'], ['Can one shed hold melting and machining?', 'It can, but keep them in separate bays with a wall between. Dust and heat shorten the life of machine tools.'], ['Do you have a Coimbatore office?', 'No. Our only office is in Hosur. The contractor we name for your job works in your area.']],
    from: ['bee', 'coimbatorePlan', 'tnpcb', 'deepika'],
    related: ['/foundry-workshop-shed/', '/factory-shed-with-crane/', '/factory-shed-cost-tamil-nadu/', '/shed-quote-checklist/'],
  },

  sriperumbudur: {
    place: 'Sriperumbudur', towns: 'Sriperumbudur, Oragadam and Kanchipuram',
    title: 'Factory Shed Construction in Sriperumbudur, Oragadam',
    description: 'Factory shed construction in Sriperumbudur, Oragadam and Kanchipuram for auto and electronics suppliers: crane sheds and extensions during production.',
    answer: 'Hosur Shed Works takes on factory shed construction in Sriperumbudur, Oragadam and Kanchipuram, mainly for auto and electronics suppliers. Many jobs here are extensions beside a running line, so the plan for dust, lifting and shutdown hours matters as much as the steel. We arrange the contractor, site visit and written quote.',
    sizes: [10000, 20000, 50000],
    sections: [
      { h: 'Which industrial parks are here?', table: { head: ['SIPCOT park', 'Extent'], rows: [['Sriperumbudur Phase I, II and III, including the SEZ', '2,185 acres'], ['Oragadam Phase I, including the SEZ', '3,074 acres'], ['Irungattukottai', '1,844 acres'], ['Vallam-Vadagal Phase I and II', '1,456 acres'], ['Pillaipakkam', '1,131 acres']], note: book }, p: ['The Kanchipuram district export plan names Hyundai at Sriperumbudur. Large plants like this need suppliers nearby, and supplier sheds usually have to grow in steps as orders arrive.'] },
      { h: 'How do we extend a shed during production?', ul: [['Before work', 'Agree the shutdown days, lifting hours and which gate the builders use.'], ['Outside first', 'Footings and new frames go up beyond the old end wall, while the line keeps running.'], ['Dust barrier', 'A sealed temporary wall goes up inside before the old wall is opened.'], ['Joining', 'The roof joint, gutter and floor joint are done in a planned shutdown, often a weekend or holiday.'], ['Services', 'Power, air and fire lines are extended last and tested before the new bay is used.']], link: ['/factory-shed-extension/', 'More on shed extensions'] },
      { h: 'What will your customer check?', p: ['Large buyers often audit a supplier\'s building. Ask yours for the list before you design. It may cover floor marking, lighting, fire exits, separate areas for rejected parts, and clean assembly rooms.'] },
      { h: 'What about crane sheds?', p: ['Tool rooms and press shops usually need a crane for dies. Give the die weight, the hook height and the turning space. If only one bay needs a crane, design that bay for it and keep the rest lighter.'], link: ['/factory-shed-with-crane/', 'Planning a shed with a crane'] },
    ],
    drivers: [['Working beside production', 'Night or weekend work and dust barriers add cost'], ['Customer audit needs', 'Lighting, flooring and fire items may go beyond the basic shed'], ['Crane bay', 'One strong bay can cost less than a crane-ready building'], ['Clean assembly areas', 'Ceilings, insulation and air conditioning add load and cost'], ['Joint with the old shed', 'Old frames and footings must be checked before anything is attached'], ['Size', 'A bigger shed costs less per sq ft']],
    visit: 'The old frame, gutters, floor levels, lifting space and your shift timings are checked on site.',
    warehouse: 'Supplier warehouses here depend on dock count and truck waiting space. Work both out for your busiest hour.',
    peb: 'For an extension, a PEB supplier needs the old drawings or a site measurement first. Be careful with any price given without either.',
    roofing: 'Our contractor here also takes on roof work.', fabrication: 'Our contractor here also takes on steel fabrication.',
    questions: [['Who extends factory sheds in Sriperumbudur?', 'Ask any contractor for an extension they finished beside a running line. We name ours in your quote.'], ['How long will my line stop?', 'It depends on the joint, the crane and your services. Ask for the exact shutdown hours in the written plan.'], ['Do you have a Chennai office?', 'No. Our only office is in Hosur.']],
    from: ['sipcotBook', 'kanchiPlan', 'deepika'],
    related: ['/factory-shed-extension/', '/factory-shed-with-crane/', '/factory-shed-cost-tamil-nadu/', '/warehouse-construction/'],
  },
};
