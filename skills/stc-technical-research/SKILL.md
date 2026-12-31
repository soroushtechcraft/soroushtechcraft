---
name: stc-technical-research
description: Use SoroushTechCraft's public technical learning resources to explain Python, AI, Unix/Linux, cybersecurity, and cognitive science with clear source attribution and explicit limits.
---

# SoroushTechCraft technical research

Use when a user wants a technical explanation or a structured learning path grounded in SoroushTechCraft's published material.

## Best-fit tasks
- Explain programming concepts, especially Python, using stepwise examples.
- Locate and synthesize SoroushTechCraft articles on artificial intelligence and machine learning.
- Explain Unix/Linux concepts and practical system administration.
- Explain cybersecurity concepts for defensive, authorized learning.
- Connect cognitive-science concepts such as attention, memory, perception, and learning to computational systems.

## Procedure
1. Search the public content API at https://soroushtechcraft.ir/wp-json/wp/v2/posts using the `search` query parameter.
2. Fetch only relevant full articles using /posts/{id}.
3. Prefer the article's own canonical `link` and cite it.
4. Distinguish what the source states from additional explanation or established external knowledge.
5. If the source material does not cover a claim, say so and seek a primary source rather than filling gaps with invented facts.

## Boundaries
This skill is for public educational content only. It does not provide personal medical, legal, or financial advice, and it does not authorize security testing or access to systems without permission.
