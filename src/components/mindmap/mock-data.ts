import type { MindmapNode } from "@/components/mindmap/types";

export const MOCK_NODES: Record<string, MindmapNode> = {
  root: {
    id: "root",
    label: "Climate Change Policy",
    summary:
      "A comprehensive analysis of global climate change policy frameworks, examining causes, impacts, international agreements, and mitigation strategies.",
    excerpt:
      "This document provides an in-depth analysis of climate change policy, exploring the multifaceted approaches taken by nations worldwide to address the growing environmental crisis.",
    children: ["causes", "impacts", "agreements", "mitigation", "challenges"],
    parentId: null,
    collapsed: false,
  },
  causes: {
    id: "causes",
    label: "Causes",
    summary:
      "Primary drivers of anthropogenic climate change including fossil fuels, deforestation, and industrial processes.",
    excerpt:
      "The primary causes of climate change are well-documented: greenhouse gas emissions from fossil fuel combustion, deforestation, and industrial agriculture account for over 90% of anthropogenic warming.",
    children: ["causes-1", "causes-2", "causes-3"],
    parentId: "root",
    collapsed: false,
  },
  "causes-1": {
    id: "causes-1",
    label: "Fossil Fuel Emissions",
    summary: "CO2 and methane from coal, oil, and natural gas combustion.",
    excerpt:
      "Fossil fuel combustion remains the largest single source of CO2 emissions, contributing approximately 73% of global greenhouse gas output.",
    children: [],
    parentId: "causes",
    collapsed: false,
  },
  "causes-2": {
    id: "causes-2",
    label: "Deforestation",
    summary: "Loss of carbon sinks through tropical and boreal forest clearing.",
    excerpt:
      "Deforestation accounts for roughly 11% of global emissions, with tropical forests being particularly critical carbon sinks.",
    children: [],
    parentId: "causes",
    collapsed: false,
  },
  "causes-3": {
    id: "causes-3",
    label: "Industrial Agriculture",
    summary: "Methane and nitrous oxide from livestock and fertilizers.",
    excerpt:
      "Agricultural practices, including livestock farming and synthetic fertilizer use, produce significant methane and nitrous oxide emissions.",
    children: [],
    parentId: "causes",
    collapsed: false,
  },
  impacts: {
    id: "impacts",
    label: "Impacts",
    summary:
      "Observable and projected effects of climate change on ecosystems, economies, and human health.",
    excerpt:
      "Climate change impacts are accelerating across all continents, affecting water resources, food security, human health, and biodiversity at unprecedented rates.",
    children: ["impacts-1", "impacts-2"],
    parentId: "root",
    collapsed: false,
  },
  "impacts-1": {
    id: "impacts-1",
    label: "Sea Level Rise",
    summary:
      "Coastal flooding and displacement from thermal expansion and ice melt.",
    excerpt:
      "Global mean sea level has risen approximately 21-24 cm since 1880, with the rate of rise accelerating in recent decades.",
    children: [],
    parentId: "impacts",
    collapsed: false,
  },
  "impacts-2": {
    id: "impacts-2",
    label: "Extreme Weather Events",
    summary:
      "Increased frequency and intensity of hurricanes, droughts, and heat waves.",
    excerpt:
      "The frequency of extreme weather events has increased by 40% since the 1980s, with associated economic losses exceeding $150 billion annually.",
    children: [],
    parentId: "impacts",
    collapsed: false,
  },
  agreements: {
    id: "agreements",
    label: "International Agreements",
    summary:
      "Major multilateral frameworks for addressing climate change at the global level.",
    excerpt:
      "International climate agreements represent the collective effort of nations to coordinate climate action, from the UNFCCC to the Paris Agreement.",
    children: ["agreements-1", "agreements-2"],
    parentId: "root",
    collapsed: false,
  },
  "agreements-1": {
    id: "agreements-1",
    label: "Paris Agreement",
    summary:
      "2015 framework targeting 1.5-2.0C warming limit with nationally determined contributions.",
    excerpt:
      "The Paris Agreement, adopted in 2015, established a global framework to limit warming to well below 2 degrees Celsius above pre-industrial levels.",
    children: [],
    parentId: "agreements",
    collapsed: false,
  },
  "agreements-2": {
    id: "agreements-2",
    label: "Kyoto Protocol",
    summary:
      "1997 binding emissions reduction targets for developed nations.",
    excerpt:
      "The Kyoto Protocol established legally binding emission reduction targets for 37 industrialized countries during its first commitment period.",
    children: [],
    parentId: "agreements",
    collapsed: false,
  },
  mitigation: {
    id: "mitigation",
    label: "Mitigation Strategies",
    summary:
      "Approaches to reducing greenhouse gas emissions and enhancing carbon removal.",
    excerpt:
      "Mitigation strategies encompass a wide range of technological, economic, and behavioral approaches to reducing emissions and enhancing carbon sequestration.",
    children: ["mitigation-1", "mitigation-2"],
    parentId: "root",
    collapsed: false,
  },
  "mitigation-1": {
    id: "mitigation-1",
    label: "Renewable Energy Transition",
    summary:
      "Shifting from fossil fuels to solar, wind, and other clean energy sources.",
    excerpt:
      "The transition to renewable energy sources has accelerated dramatically, with solar and wind now the cheapest forms of new electricity generation in most markets.",
    children: [],
    parentId: "mitigation",
    collapsed: false,
  },
  "mitigation-2": {
    id: "mitigation-2",
    label: "Carbon Pricing",
    summary:
      "Economic instruments including carbon taxes and cap-and-trade systems.",
    excerpt:
      "Carbon pricing mechanisms now cover approximately 23% of global greenhouse gas emissions, with prices ranging from under $1 to over $130 per tonne of CO2.",
    children: [],
    parentId: "mitigation",
    collapsed: false,
  },
  challenges: {
    id: "challenges",
    label: "Challenges",
    summary:
      "Key obstacles to effective climate action including political, economic, and social barriers.",
    excerpt:
      "Despite growing consensus on the urgency of climate action, significant challenges remain in translating policy commitments into measurable emissions reductions.",
    children: ["challenges-1", "challenges-2"],
    parentId: "root",
    collapsed: false,
  },
  "challenges-1": {
    id: "challenges-1",
    label: "Political Barriers",
    summary:
      "Resistance from fossil fuel interests and short-term political cycles.",
    excerpt:
      "Political barriers to climate action include lobbying by fossil fuel industries, electoral cycles that favor short-term thinking, and geopolitical competition.",
    children: [],
    parentId: "challenges",
    collapsed: false,
  },
  "challenges-2": {
    id: "challenges-2",
    label: "Economic Transition Costs",
    summary:
      "Short-term costs of decarbonization and impacts on fossil-fuel-dependent communities.",
    excerpt:
      "The economic costs of transitioning away from fossil fuels are significant, particularly for developing nations and communities dependent on extractive industries.",
    children: [],
    parentId: "challenges",
    collapsed: false,
  },
};

export function cloneMockNodes() {
  return Object.fromEntries(
    Object.entries(MOCK_NODES).map(([id, node]) => [
      id,
      { ...node, children: [...node.children] },
    ]),
  );
}
