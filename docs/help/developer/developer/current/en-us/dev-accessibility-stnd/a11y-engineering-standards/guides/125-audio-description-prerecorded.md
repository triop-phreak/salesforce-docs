---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 454b28c2b22e5a7a3857df9d13bf5932972ee631863273b6d5dcfb04d83b691d
title: 1.2.5 Audio Description (Prerecorded) (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/125-audio-description-prerecorded.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/125-audio-description-prerecorded.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c14e361bcccbe0c11f6d759d2f2d0c05f0b7fdb16aeac58e6fb171ebf8fa1b0
---
# 1.2.5 Audio Description (Prerecorded) (AA)

This guide explains Success Criterion (SC) 1.2.5 Audio Description (Prerecorded). It covers the requirement that prerecorded video provide an audio description of essential visual content, plus testing steps, example bugs, and fixes.

## Benefits

This SC benefits people who are blind or have visual impairments by making sure there is an audio description of visual content in videos. Visual content needing an audio description can include important scene changes, text on the screen (for example, the name of someone being interviewed), charts or figures, or anything else that's essential to fully understanding the video content.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

An alternative audio description of the prerecorded video content is provided for synchronized media. This can consist of either part of the video's main audio track (for example, a voiceover reading the text of a slide out loud) or a separate audio track that includes audio descriptions to provide equivalent information to the visual content.

Some examples of video requiring an audio description or media alternative include:

- **A recording of a product lead giving a demo of a Salesforce product.** The person giving the demo describes what is on the screen and what they are doing, which provides audio description for blind users without requiring a separate descriptive audio track.
- **A video with lots of on-screen text.** For example, a video shows an animation of sales figures over time. These figures must be described in audio.

**Exception:** When video content is both of the following, it is exempt from this SC:

1. The video is an accessible media alternative for text
2. The media is clearly labeled as such

**Note for auditors:** When you assess existing content and test videos for audio description or media alternative bugs, follow this guidance:

| **Audio description** | **Text description** | **1.2.3** | **1.2.5** |
| --------------------- | -------------------- | --------- | --------- |
| No                    | No                   | Fail      | Fail      |
| No                    | Yes                  | Pass      | Fail      |
| Yes                   | No                   | Pass      | Pass      |
| Yes                   | Yes                  | Pass      | Pass      |

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Identify prerecorded files on the page that include both video and audio.
2. If the video content **does not** provide any information the audio doesn't cover, an audio description is not required.
   - Example: A simple "talking head" video interview with no text on the screen
3. If the video content **does** provide information the audio doesn't cover, then an audio description is required.
   - Example: A "talking head" video interview with a product lead, where the name in the lower third is not announced and no audio introduction is made
4. If audio description is required, verify that one of the following is available to convey the same information available in the video:

   - Audio description or voice-over that covers the visual content as part of the video's main audio track
   - A separate audio description track that users can enable to cover the visual content

   If neither option is available, it is a bug.

## Example bugs

- A video of an interview shows the name of the interviewee in text, but this is not announced or read aloud.
- A video shows charts or numbers that are not described in audio.
- Someone in a video is taking an important action (such as clicking through screens or lifting an electronic device) that is not described in audio.

## Not a bug

- If the video content is decorative or not essential to understanding the content, it does not need to be described in audio. For example:
  - A company's mascot is displayed dancing in the corner of the screen
  - The text on the screen is identical to what is being said aloud (for example, the words "Fresh fruit" are printed on-screen when the narrator describes fresh fruit)

## Techniques and bug fix recommendations

- Make sure the voice track of the video describes any essential text or important imagery in the video.
- Add a separate audio description track to the video that describes important text or imagery. The method of accessing the audio track must be accessible (for example, it's usable with the keyboard alone, follows color contrast rules, and so on).

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                                                                                     |
| ---------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | Prerecorded multimedia files (video with dialogue) containing essential information that is only conveyed visually lack an audio description track. |

## Resources

- Success Criterion: [1.2.5 Audio Description (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded.html)
- Deque University (requires login): WCAG 2.2 Conformance Testing Methodology SC [1.2.5 Audio Description (Prerecorded)](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/aa/1.2.5/1.2.5.a)
