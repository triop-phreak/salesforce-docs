---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 107d2822b30faf3f1b719ba458605efeb98bf6f045c50baeb7883bdb37efd0cd
title: Prepare Your Source Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/data_library_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.data_library_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8597a9f7d85896f480b981596c79761052d626845816b8ad3d31fad21fda9d4e
description: Get the most out of your source content by preparing it so that it’s ready for AI and human consumption. Discover best practices for structuring your content, tailoring to your audience, adding important details, and maintaining accuracy over time.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Prepare Your Source Content

Get the most out of your source content by preparing it so that it’s ready for AI and human consumption. Discover best practices for structuring your content, tailoring to your audience, adding important details, and maintaining accuracy over time.

High-performing AI systems aren’t built on raw documentation, but on structured, governed, knowledge assets.

## Knowledge-Centered Service

Knowledge-Centered Service (KCS) is a set of industry-standard best practices for knowledge management. They help you create accurate and consistent articles, which in turn improves knowledge grounding. We list some key practices here, but you can learn more at the [Consortium for Service Innovation](https://www.serviceinnovation.org/kcs/).

There are four key pillars to prepare your content for use with AI models via data libraries. You want your content to be specific, organized, detailed, and accurate. Consider how to apply these best practices to your use case. That way, you can create a more effective knowledge base that amplifies the strengths of generative AI.

## Specific

- **Consider the audience of each article.** Customers prefer short, solution-focused answers, while service representatives or developers need more technical depth. Adjust the tone, structure, and level of detail to match the identified audience’s needs.
- **Segment content into articles that focus on isolated topics.** AI systems retrieve information in fragments, so articles that combine loosely related subagents reduce coherence, dilute embeddings, and increase the risk of the model combining mismatched ideas. Ensure that each article resolves a clearly defined user intent, and avoid addressing multiple unrelated or partially related topics in a single piece.
- **Research and choose article topics strategically.** If you’re unsure what topics to cover, start by identifying the typical scenarios, questions, and problems your users face. This research ensures each article addresses real user needs, without unrelated or unnecessary information.
- **Choose clear, standard terms for key concepts and stick with them.** Define abbreviations and mark outdated terms as deprecated. Consistent terminology helps AI agents correctly link related concepts across articles and avoid generating responses that mix up ideas or misinterpret terms.

## Organized

- **Use a clear structural hierarchy.** Like people, AI systems understand content more successfully when it's logically structured. Use heading tags (H1–H6) to reflect the informational hierarchy with paragraphs, lists, and headings to signal conceptual boundaries and relationships. Clear information architecture, and sections that group semantically related ideas, improves overall chunking, parsing, and vectorization for AI consumption.
- **Spread out long-form content across fields.** Don’t store large bodies of information in a single text field. Break up content into meaningful fields that correspond to parts of the text, such as Question, Description, Resolution, and Exceptions. Explicit boundaries help to build a more precise search index and supports accurate retrieval.
- **Separate content by audience using both pre-retrieval and run-time enforcement.** The information intended for customers, service representatives, and developers should differ in depth, tone, and sensitivity. To prevent exposure errors and improve AI content retrieval:
    - For pre-retrieval separation, create dedicated fields or articles for each audience. Explicitly indicating a target audience helps agents minimize cross-audience ambiguity.
    - For run-time filtering, use access-tier metadata to ensure that agents retrieve only the content that’s appropriate for the user querying the system or the use case at hand.
- **Use metadata to boost content retrieval.** In RAG systems, queries retrieve relevant content segments before the model generates a final response. Metadata, like product tags, target audience, versioning, and access tiers, enables accurate filtering, ranking, and compliance, improving retrieval precision and ensuring agent responses are well-grounded.
- **Lead with the answer.** Put the most important information at the top of each section. When AI retrieves a chunk, the key answer needs to be visible immediately, not buried after introductory material.
- **Keep steps and lists self-contained.** If a numbered list references something explained earlier in the article, the chunk containing those steps may not include that context. Restate it briefly or link explicitly. Avoid phrases like "see above" or "as mentioned below."

## Detailed

- **Provide thorough, comprehensive information.** Generative AI performs best with detailed, comprehensive information that it can synthesize and deploy at multiple levels of detail. Prioritize clear, complete explanations over word count, especially for technical content. Detail isn’t about length but explanatory sufficiency.
- **Define the context, conditions, and assumptions for each step.** Include version applicability, environmental variables, exception handling, and clarify the reasoning behind each step. Without this, models may fill gaps with plausible but incorrect information (i.e. hallucinations).
- **Include real-world scenarios to enrich contextual grounding.** Describe examples in detail, and include best practices or considerations for common use cases. Likewise, describe common user mistakes or high-frequency escalation paths so Al systems can respond with nuance rather than generic summaries.
- **Annotate visual content like images, videos, and screenshots with clear alt-text and descriptive captions.** While visuals are easy for people to understand, AI systems rely on structured descriptions to interpret and use that context correctly. If visuals are important to your knowledge base, use a parser built for image or multimodal processing. Agentforce Data Library detects your content modes and applies the most appropriate parser for you. Even so, adding specific details like objects, visible text, layout, colors, relationships, and overall context helps improve accuracy, searchability, and consistency across systems.

## Accurate

- **Check facts and existing articles before publishing.** Make sure instructions, policies, and technical steps match an official source. Or build a subject matter expert (SME) review into your publishing workflow. If the information is wrong in the knowledge base, agents may repeat it confidently. And, if related articles say different things, you may get blended or internally inconsistent answers. While fact checking a new article, review related content for alignment or redundancy. Conflicting or redundant information creates content noise and confuses LLMs.
- **Test agent behavior and knowledge retrieval before and after deployment.** Before going live, test your agent in a low-stakes environment to confirm it retrieves and applies knowledge correctly. Tools like the [Retriever Playground](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_test.htm&type=5&language=en_US) and [Agentforce Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&type=5&language=en_US) enable you to generate test cases from the agent’s connected knowledge sources to evaluate grounding and response quality. After deployment, monitor ongoing retrieval quality by using [Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval.htm&type=5&language=en_US).
- **Update content when systems change and clearly mark new versions.** When products, policies, or regulations change, review the related knowledge immediately. Or build content updates into your development cycle. Accuracy requires ongoing updates, not one-time reviews. State which versions, dates, or conditions apply. Mark outdated processes so an agent doesn’t present old guidance as current.
- **Use AI output and user feedback as a quality signal.** Monitor how your agents perform in real sessions to identify outdated, incomplete, or misapplied guidance. Tools like [Knowledge/RAG Quality Data and Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval.htm&type=5&language=en_US), [Sessions & Intents](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_use.htm&type=5&language=en_US), and [Agent Analytics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics.htm&type=5&language=en_US) enable you to inspect sessions, track every interaction, and analyze trends. Patterns in agent behavior, user corrections, or escalations can reveal hidden gaps in your knowledge base that can be addressed to improve accuracy and alignment.
- **Publish to the right channels and verify access settings.** Make sure articles are visible in the channels your Agentforce agent serves, such as your customer portal or internal help desk. Accurate, well-written articles don't appear in AI responses if they're blocked by sharing settings or permission restrictions.

## Apply These Principles Across Your Knowledge Base

These guidelines apply at the article level. [Govern Content for AI Consumption](https://help.salesforce.com/s/articleView?id=005460254&language=en_US&type=1) covers the same framework at the system level. It includes a maturity model with four stages to help you prioritize and sequence improvements across a larger knowledge base, so you have a structured path forward even if you're not sure where to start.

#### See Also

- [Govern Content for AI Consumption](https://help.salesforce.com/s/articleView?id=005460254&type=1&language=en_US)