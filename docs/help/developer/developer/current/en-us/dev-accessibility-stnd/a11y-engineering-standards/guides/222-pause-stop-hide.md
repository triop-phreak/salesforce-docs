---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6175ae399fe5489717d54cb5cfdc1ff97d1b93875372179a2ab7d40f437c83d1
title: 2.2.2 Pause, Stop, Hide (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/222-pause-stop-hide.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/222-pause-stop-hide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57a0410089d1026b7740ecafb2f237260e8c1918581d5b100c57b5c801fc7053
---
# 2.2.2 Pause, Stop, Hide (A)

Success Criterion (SC) 2.2.2 Pause, Stop, Hide requires a way to pause, stop, or hide moving, blinking, scrolling, or auto-updating content so users aren't distracted or prevented from reading other content on the page. This guide covers the requirements, testing protocol, example bugs, and bug priority for this SC.

## Benefits

Success Criterion (SC) 2.2.2 Pause, Stop, Hide has a goal of ensuring users aren't distracted or prevented from reading other content on the page due to moving content. It benefits sighted users with cognitive disabilities or attention deficit disorder who may find it difficult to focus if there is motion on the page. In addition to motion being potentially distracting, if there is moving content such as a carousel that automatically advances, users may not be able to finish reading the content before it advances.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

#### Moving, blinking, or scrolling content

For any moving, blinking, or scrolling information that (1) starts automatically, (2) lasts more than 5 seconds, and (3) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it unless the movement, blinking, or scrolling is part of an activity where it is essential.

Examples of moving, blinking, or scrolling content include but are not limited to:

- Carousels that automatically advance
- Banners that blink or animate
- Decorative looping animations presented in parallel with other content
- Particle animations (for example, falling snow that takes up the whole page)
- Video backgrounds
- Animated buttons, for example a "Click here" floating button that continuously pulses to catch the user's attention

#### Auto-updating content

For any auto-updating information that (1) starts automatically and (2) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it or to control the frequency of the update unless the auto-updating is part of an activity where it is essential.

**note:** Auto-updating content requires a method of pausing, stopping, or hiding regardless of duration. The 5-second rule doesn't apply here.

Examples of auto-updating content include but are not limited to:

- An updating "Breaking News" section of a page that automatically loads news stories
- Tickers (for example, stock prices or sports scores)

#### Exceptions

Exceptions to this SC are only permitted when the movement or animation is essential to the activity. Examples are rare, but include:

- An automatically updating countdown that warns you of an impending logout for security reasons.
- A character moving on a screen in a video game is essential to the activity.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Best practices

- If a user pauses a moving element, that preference should persist across sessions so they don't have to re-pause it every time they log in.
- Elements should automatically pause their movement when a user hovers over them with a mouse or moves keyboard focus to the element. For example, if a user hovers over a "Breaking News" headline to read it, it shouldn't change while the user is hovering over it.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Locate any moving, blinking, or scrolling content where the movement lasts for more than 5 seconds.
2. Verify that there is a way for the user to stop, pause, or hide the content. If there is no such mechanism, it's a bug.
3. Verify that once the content is paused or stopped, it doesn't resume on its own (unless initiated by the user). If it resumes on its own, it's a bug.

## Example bugs

- A page has multiple dynamically loading sections that load at different rates. Some of the sections have animated spinners for longer than 5 seconds, which can be distracting when users are trying to interact with the loaded sections of the page.
- An autoplaying, looping video background is used as the hero image of an event page. There is no way to stop the video.

## Not a bug

- Animated content that isn't presented in parallel with other content isn't a bug. Examples include:
  - If a spinner icon is present on a page **not** in parallel with other content (for example, if it takes over the entire page), and is present longer than 5 seconds, this isn't a bug.
  - Full-page loading states, for example if a full-page animation shows while a report is being generated. This isn't a bug because it's not presented alongside other content.
- If moving, blinking, scrolling, or automatically updating content starts automatically but **does not** last longer than 5 seconds, it passes this SC.

## Techniques and bug fix recommendations

- Provide users with a keyboard-accessible way to pause, stop, or hide any moving or animated content.
- Follow accessible SLDS patterns for elements such as [Carousel](https://www.lightningdesignsystem.com/2e1ef8501/p/99642e-carousel/b/74d5d4).
- Use the `@media (prefers-reduced-motion: reduce)` query to disable or simplify non-essential transitions and animations.
- Remove any moving or animated content from the page.

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                         |
| ---------------------------- | ------------ | --------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | There is no stop, pause, or hide function for animations lasting longer than 5 seconds. |

## Resources

- Success Criterion: [2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.2.2 Pause, Stop, Hide](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/2.2.2/)
