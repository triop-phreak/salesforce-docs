---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f508cabc7f72f257e0fbb9e05541812e7ea0a0f650d3c378337862645e91ff38
title: Agentic Content Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_ac_tips_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_tips_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb6faf4ec04270b436f61c5b2c82198aaca7b27461d0a185cb1bec658cb6ef6a
description: The quality of your prompt directly affects the quality of generated agentic content. Vague or incomplete inputs can lead to generic content that requires more manual refinement. Enter prompts that include specific information about your campaign and clearly describe the content you want.
products:
  - Marketing
release: "264"
---
# Agentic Content Best Practices

The quality of your prompt directly affects the quality of generated agentic content. Vague or incomplete inputs can lead to generic content that requires more manual refinement. Enter prompts that include specific information about your campaign and clearly describe the content you want.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Enter Clear Prompts with Supporting Context

Be specific about channels, audience, and campaign goals in your prompts. Describe your brand, audience, and campaign. Add brand assets, supporting docs, and [detailed campaign briefs](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_prepare_grounding.htm&release=264.0.0&type=5 "For the best results, create your brand, marketing briefs, images, and other assets before generating content. Use these resources to ground your content and make sure that your content follows corporate standards and aligns with campaign goals.") to your prompts. Be clear about what you don’t want to include in content as well. This context helps to generate effective, on-brand content that needs fewer manual revisions.

- Channel and goal: Specify the message channels and the purpose of the message, such as welcoming customers or promoting a product.
- Audience: Describe the recipients. For example, “existing collectors who have purchased from you before” is more specific than just “customers.”
- Facts: Provide product details, prices, dates, promotion codes, and locations.
- Feel: Describe the experience that you want to create, such as calm and restorative or premium and understated.
- Voice and tone: Describe how you want the words to sound, such as elegant and restrained or upbeat and playful.
- Layout: Specify the sections you want, their order, and their arrangement.
- Calls to action: Provide exact labels for a primary and a secondary call to action. A secondary option gives readers who aren't ready to buy another reason to engage.
- Assets: Attach images, logos, and documents to use.

When you describe your brand in the prompt, include colors, fonts, tone, spacing, logo rules, and component rules. For brand context, attaching a PDF with brand guidelines can provide more detail than a brand description in your prompt or the brand stored in CMS. The usefulness of a CMS brand also depends on how colors are configured.

If you already have a campaign brief in a PDF, attach it rather than retyping it. You can attach multiple documents, such as a brief, brand guidelines, a product sheet, and business rules. For example, specify that content requires a loyalty disclaimer or can’t mention competitors.

## Start with These Example Prompts for Content and Design

A natural paragraph works well as a prompt. Use these examples as starting points. Replace the campaign details with your own and attach assets that your prompt references.

- Use the same brief and brand guidelines across channels to keep the key message and tone consistent. With detailed documents attached, your prompt can be short.
    
    Create an email and an SMS for this campaign based on the attached brief and brand guidelines. Follow the email sections, colors, fonts, and calls to action in the document. Keep the key message and tone consistent across both channels. Personalize the content by using the $individual data provider.
- Specify approved assets and required header and footer content. If you want only your own images, explicitly tell the agent not to generate new ones. Include your social media links and ask for multiple options when you want a choice.
    
    Create email, SMS, and MMS content for this campaign based on the attached brief. Create multiple options so that I can choose. Use the attached images. Do not generate new images. Do not include any offers. Stick to the key message. Personalize the content by using the $individual data provider. For emails, include the attached logo in the header. Include a disclaimer, an unsubscribe link, and the social media links provided in the brief in the footer.
- To reuse a design, attach a PDF of a previous email with your new campaign brief. Distinguish the design reference from the campaign source so that the agent doesn't reuse the old message or products.
    
    The attached PDF is an email we've sent before and like. Create a new email for the campaign in the attached brief that follows the same layout, section order, and visual style. Use the new campaign's message, products, and calls to action, not the old ones. Use the logo from the attached assets at the top of the email.
- To tailor an existing email to different audiences, ask for brand variants. Specify what stays the same and what changes. Use this prompt after the first email is on the canvas.
    
    Create two variants of this email, each with a new brand. Tailor one to coffee lovers and the other to matcha lovers. Keep the same layout and key message, but change the colors, imagery, and voice to suit each audience.
- Describe the feel and the voice. The feel influences the layout, imagery, copy, and pacing. For example, premium and understated describes the overall experience, while elegant and restrained describes how the words sound.
    
    We're launching a limited edition for our watch atelier. I want the email to feel premium and understated: quiet confidence, not hype. The audience is existing collectors who've bought from us before. It's the Meridian automatic, a run of only 200 pieces, hand-finished, at $2,400. Lead with the craftsmanship story: the movement, the sapphire caseback, and the individually numbered dials. Then show two options: reserve online now or book a private in-boutique viewing in New York or London. Use close, low-key studio imagery with ample negative space and no lifestyle clutter. The voice is elegant and restrained. Use "Reserve Yours" as the primary call to action and "Book a Viewing" as the secondary. Close with a line about the limited run so it feels time-sensitive without shouting.
- Describe the layout and give the email a clear structure. Specify arrangements such as alternating image and text sections or a three-column product row. Include sections that support your message, rather than relying on one image and one paragraph.
    
    Introduce our new at-home spa ritual kit to our wellness newsletter subscribers. Make it feel calm, restorative, and unhurried. The kit is $65 and includes a cleansing balm, a clay mask, and a restoring facial oil. Describe the three-part ritual: cleanse, mask, and restore. Give each part a sentence about what it does and how it feels. Emphasize a 20-minute moment for yourself, not a chore. Add a trust statement about clean, cruelty-free ingredients. Use natural daylight, botanicals, muted earth tones, and textures in the imagery. The voice is gentle and reassuring, never salesy. Use "Shop the Ritual" as the primary call to action and "Explore the Steps" as the secondary. Keep the layout roomy with generous spacing.
- Give the agent a specific voice. A short description, such as upbeat and playful or gentle and reassuring, helps guide the wording.
    
    Create an email announcing Crunchwell's new Chili Lime tortilla chips to our snack subscribers. The tone is bold and energetic. This is a snack brand, not a wellness company. Keep it fun and high-energy. The voice is upbeat, cheeky, and a little irreverent. Use alternating image and text sections: a hero, the flavor story, three ways to eat them, and a closing call to action. Use "Grab a Bag" as the primary call to action and "Find a Store" as the secondary.

To request personalization, include something like: Personalize the content by using the $individual data provider.

To keep the content factual, specify: Only use these facts. or Do not include any offers.

Identify a logo explicitly, such as Insert the logo from the attached assets at the top of the email.

## Use Focused Follow-up Prompts for Refinement

Treat the first draft as a starting point. When the content is on the canvas, use focused follow-up prompts to refine the copy, layout, or channel.

- Make the headline shorter and punchier.
- Give me two more subject line options under 50 characters, plus a preheader.
- Add more white space between sections.
- Turn this content into an alternating image with text sections.
- Make this message feel more premium: fewer words, more white space.
- Now create an SMS version under 160 characters with the same key message.
- Swap the order of the second and third sections.

For small changes, such as a word or a color, editing directly on the canvas is often quicker than asking the agent.