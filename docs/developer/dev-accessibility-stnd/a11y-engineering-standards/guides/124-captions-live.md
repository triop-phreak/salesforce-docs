---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79f467582f20843c201a8b36a7d3b12a866e59c47107cc1775487f89e8c5b1a6
title: 1.2.4 Captions (Live) (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/124-captions-live.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/124-captions-live.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ebf17a04859b68e432e766ca33a20927f1f20e8f448ed5518f3be606e27f8cf
---
# 1.2.4 Captions (Live) (AA)

This guide explains Success Criterion (SC) 1.2.4 Captions (Live). It covers the requirement that live video with audio have synchronized captions, the Salesforce standard for live events on platforms without native captioning, and testing steps, example bugs, and fixes.

## Benefits

Success Criterion (SC) 1.2.4 Captions (Live) primarily benefits users with hearing disabilities when watching live or real-time videos with audio content. Users who cannot hear will benefit from captions that are synchronized with the audio content.

This SC deals with live video. For prerecorded video, see [1.2.2 Captions (Prerecorded)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/122-captions-prerecorded.md).

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

**note:** Be careful when filing bugs to put live video caption bugs under this SC rather than [1.2.2 Captions (Prerecorded)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/122-captions-prerecorded.md), which is only for prerecorded media.

Synchronized captions are provided for all live synchronized media (that is, media with audio synchronized to the video).

Captions must provide an experience that is equivalent to that of the audio track. This means:

1. Captions must be synchronized with the audio content.
2. Speakers must be identified in the captions if it is not obvious who is speaking.
3. Important or meaningful music and sound effects must be identified when necessary to understand the content.

### Salesforce Accessibility Standards

- If a live event is hosted on a platform that does not support native captioning (for example, certain legacy web-conferencing tools), an external captioning link (for example, StreamText) must be provided in the event invitation and prominently in the chat at the start of the session.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- If live captions fail due to technical issues, a full transcript must be posted within 24 hours of the event conclusion. This does not fix the caption failure of the live event, but mitigates the damage for users with hearing disabilities.
- Aim for a captioning accuracy rate of 98% or higher.
- For high-stakes live events (for example, keynotes), use professional CART (Communication Access Realtime Translation) services rather than automated AI captioning.
- Minimize caption lag. Captions ideally appear within 3–6 seconds of the spoken word to maintain synchronization with visual cues.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Identify any live video with audio.
2. Determine whether there is a way to enable captions. If captions cannot be enabled, it is a bug.
3. Verify that the captions provide an equivalent experience to the audio by making sure:

   - Captions are synchronized with the audio content.
   - Speakers are identified in the captions.
   - Important or meaningful music and sound effects are identified when necessary to understand the content.

   If captions do not meet these requirements, it is a bug.

## Example bugs

- A live streaming video is available without synchronized captions that match the audio.

## Not a bug

- There is no mandate for the placement or location of the live captions. The captions need to be synchronized with the audio content, but don't necessarily have to be overlaid at the bottom of the video.
  - For example, if there is a scrolling transcript adjacent to the video that is synchronized with the audio of the video, this is sufficient.
  - StreamText (which generally opens in a new tab) is acceptable for legacy media players that do not support live captioning.
- A live stream has no audio (for example, a live silent feed of a construction site). Because there is no audio track, no captions are required.

## Techniques and bug fix recommendations

- Make sure there are synchronized captions available for all media with video and audio.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                             |
| ---------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking       | P1           | Live video (video with audio files) lacks text-based synchronized captions.                                                                 |
| Accessibility: Task Blocking       | P1           | Live captions are present but are so inaccurate (for example, AI hallucinations or gibberish) that the meaning of the presentation is lost. |
| Accessibility: Difficult to Finish | P2           | Captions are present but lag by more than 15 seconds, causing the text to describe something that is no longer on screen.                   |

## Resources

- [Salesforce Accessibility: Accessible Events](https://www.salesforce.com/company/accessibility/events/)
- [Trailhead: Inclusive and Accessible Events](https://trailhead.salesforce.com/content/learn/modules/inclusive-and-accessible-events)
- Success Criterion: [1.2.4 Captions (Live)](https://www.w3.org/WAI/WCAG22/Understanding/captions-live.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.2.4 Captions (Live)](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/1.2.4/)
