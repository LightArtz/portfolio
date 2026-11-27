"use client"

import { motion, type Variants } from "framer-motion"
import { Briefcase, School } from "lucide-react"

const experienceData = [
  {
    icon: <Briefcase />,
    company: "PT Cyberindo Aditama (CBN), Jakarta",
    role: "Data Engineer Intern",
    period: "Feb 2026 – Present",
    description: [
      "Built a nightly production ETL pipeline in Apache NiFi in 7 weeks. It brings 14 regional SQL Server databases into one PostgreSQL customer platform (tens of millions of rows).",
      "Designed change detection for source tables with no update history: each run compares row fingerprints with the last good run, so net inserts, updates and deletes are caught, and it recovers by itself from a missed run.",
      "Migrated 11.2M+ rows from 14 regional databases, which had no entity-relationship diagrams, to a new AI platform. Each business module (for example, products) ran first on one pilot regional database, then passed a human checkpoint and validation checks.",
      "Designed the LLM-agent workflow for the migration. The agent grades each column mapping by the evidence behind it, and any mapping not graded high goes to a reviewer. Delivery per module fell from an estimated 8 weeks to about 2–7 days.",
    ],
  },
  {
    icon: <School />,
    company: "Bina Nusantara University (BINUS)",
    role: "Undergraduate Thesis: EV Charging Station Siting in Jakarta",
    period: "Dec 2025 – Present",
    description: [
      "Studied how much demand coverage is lost when public EV charging stations are placed near substations, using open data for mainland Jakarta (OpenStreetMap roads and points of interest, and 58 high-voltage substations).",
      "With a fellow student, formulated a Maximal Covering Location Problem (MCLP) with a substation-proximity term and compared user-centric, grid-centric and balanced siting. Found the open data, implemented the first version of the model code, and re-ran the main results for the revised manuscript.",
      "With 1,848 stations, each covering demand within 250 m in a straight line, grid-centric siting placed stations 1.75 km closer to a substation on average than user-centric siting, but covered 16.6% of demand instead of 85.7%.",
      "First-author journal manuscript, “Balancing demand coverage and substation proximity in siting public electric vehicle charging stations in Jakarta”. The revised manuscript was submitted to Discover Cities on 17 Nov 2026 and is awaiting the editor’s decision. Code and data are public on Mendeley Data (doi: 10.17632/sjdtcw5ssp.1).",
    ],
  },
  {
    icon: <School />,
    company: "Bina Nusantara University (BINUS)",
    role: "IEEE Conference Paper (ICORIS 2025)",
    period: "Sep 2025",
    description: [
      "First author of “Evaluating geometric transformations, FA-GAN augmentation, and CutMix to improve facial expression recognition”. The paper came from a three-student project in the Research Methodology course.",
      "Presented the paper orally at the 2025 7th International Conference on Cybernetics and Intelligent System (ICORIS). It is in the IEEE proceedings, doi: 10.1109/ICORIS67789.2025.11296013.",
    ],
  },
  {
    icon: <Briefcase />,
    company: "Timedoor Academy",
    role: "Programming Teacher",
    period: "Sep 2025 – Jan 2026",
    description: [
      "Taught programming with Python, Scratch and Roblox to students aged 5 to 18, in classes of 4 or 5.",
      "Adapted each lesson to the student's age and level.",
    ],
  },
  {
    icon: <School />,
    company: "Binus Student Learning Community",
    role: "Manager, IT Development Division",
    period: "Feb 2025 – Feb 2026",
    description: [
      "Led a 10-person team maintaining university web platforms.",
      "Managed the development of the Study2Challenge hackathon platform and the Nindyamaya mentoring platform.",
    ],
  },
]

const cardVariants: Variants = {
  offscreen: {
    y: 100,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8,
    },
  },
}

export default function ExperienceSection() {
  return (
    <motion.section
      className="relative bg-black text-white py-20 px-6"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="absolute inset-0 opacity-75"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-4xl font-bold text-white text-center mb-16">
          Career & Experience
        </h2>

        <div className="space-y-12">
          {experienceData.map((item, index) => (
            <motion.div
              key={index}
              className="grid md:grid-cols-[auto_1fr] gap-6 md:gap-10 items-start"
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.5 }}
              variants={cardVariants}
            >
              {/* Icon */}
              <div className="flex items-center justify-center bg-gray-800/50 border border-gray-700/50 rounded-full w-16 h-16 text-purple-400">
                {item.icon}
              </div>

              {/* Content */}
              <div className="border-l-2 border-gray-700/50 pl-8 md:pl-10 py-2">
                <p className="text-gray-400 text-sm font-medium mb-1">{item.period}</p>
                <h3 className="text-2xl font-bold text-white mb-2">{item.role}</h3>
                <p className="text-purple-400 font-semibold text-lg mb-4">{item.company}</p>
                
                {/* Bullet Points */}
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                    {item.description.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}