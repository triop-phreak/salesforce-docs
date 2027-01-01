---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5289a33679fdeae4e3e2d0ee40ddd178dcd33fc31922cafee05ac4f85209780d
title: Unified WhatsApp Functionality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_whatsapp_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_whatsapp_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cac625f370389e474fe003246c782687d450fa071960b2aaf5d99bb148427981
description: Explore the functionality of Unified WhatsApp, and compare it with WhatsApp channels in Service Cloud Digital Engagement and Marketing Cloud Engagement.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Unified WhatsApp Functionality

Explore the functionality of Unified WhatsApp, and compare it with WhatsApp channels in Service Cloud Digital Engagement and Marketing Cloud Engagement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: </p>
            <ul>
              <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

              <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

              <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                Cloud Engagement</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

If a functionality is listed as “not applicable” in a particular type of channel, that’s because it doesn’t fit the channel’s purpose or limits. For example, service rep functionality doesn’t apply to Marketing Cloud Engagement because marketing interactions typically involve only automated responses from a company.

## Setup and Routing

   
| Functionality | Unified Messaging | Service Cloud | Marketing Cloud Engagement |
| --- | --- | --- | --- |
| Automated channel setup (no case required) | Yes | Yes | Yes |
| Message routing method | Journey Builder for Marketing Cloud Engagement interactions, marketing flows for Marketing Cloud Next interactions, and Omni-Channel flows for service interactions | Omni-Channel | Journey Builder |
| Tab-based capacity | Yes, during service interactions | Yes | Not applicable |
| Status-based capacity | Yes, during service interactions | Yes | Not applicable |

## Messaging Session Start and End

   
| Capability | Unified Messaging | Service Cloud | Marketing Cloud Engagement |
| --- | --- | --- | --- |
| Customer can start session | Yes | Yes | Yes |
| Agent can start session | Yes, via the Send Message global action | Yes, via the Send Message global action | No |
| Automated outbound messages | Yes | Yes, via the Send Conversation Messages invocable action | Yes, via Journey Builder |
| Agent can end session | Yes | Yes | Not applicable |
| Agent can mark session inactive | Yes | Yes | Not applicable |
| Available session statuses | Yes | New, Consent, Waiting, Active, Inactive, Ended, Error | Not applicable |
| Send and receive messages via an API | No | No | Yes, via the Marketing Cloud LLTS WhatsApp API (send and receive) |

## Customer Experience

   
| Capability | Unified Messaging | Service Cloud | Marketing Cloud Engagement |
| --- | --- | --- | --- |
| Typing indicator: customer side | Yes | Yes | Not applicable |
| Typing indicator: agent side | No | No | Not applicable |
| Read receipts: customer side | Yes | Yes | Not applicable |
| Read receipts: agent side | No | No | Not applicable |
| Delivered receipts: customer side | No | No | Not applicable |
| Delivered receipts: agent side | Yes | Yes | Not applicable |
| Desktop application support | Yes | Yes | Not applicable |

## Agent Experience

   
| Capability | Unified Messaging | Service Cloud | Marketing Cloud Engagement |
| --- | --- | --- | --- |
| Quick text | Yes | Yes | Not applicable |
| Message templates | Yes | Yes | Not applicable |
| Einstein recommended replies | Yes | Yes | Not applicable |
| Agent-to-agent transfer | Yes | Yes | Not applicable |
| Agent-to-flow transfer | Yes | Yes | Not applicable |
| Agent-to-queue transfer | Yes | Yes | Not applicable |
| Flag raise | Yes | Yes | Not applicable |
| Supervisor whisper to agents | Yes | Yes | Not applicable |
| Conversation transcripts | Yes | Yes | Not applicable |
| After-conversation work timer | Yes | Yes | Not applicable |
| Einstein Bots integration | Yes | Yes | Not applicable |
| Individual-object linking | Yes | Yes | Not applicable |
| Channel menu | Yes | Yes | Not applicable |

## Content Sharing

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24447e746">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24447e749">Unified Messaging</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24447e752">Service Cloud </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24447e755">Marketing Cloud Engagement </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">File sharing</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Text</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes, up to 1,024 characters for template messages and up to 4,096 characters for
              session messages</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">
              <p>Yes, up to 4,096 characters. </p>
              <p style="margin-bottom:0;">Inbound text-only messages over 9 MB are sent as an
                attachment.</p>
            </td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes, up to 1,024 characters for template messages and up to 4,096 characters for
              session messages</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Emoji</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Images</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes; file types and size limits vary by the type of interaction (service versus
              marketing).</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">
              <p>Yes, up to 5 MB inbound and 25 MB outbound: .jpeg, .png.</p>
              <p style="margin-bottom:0;">Images must be 8-bit, RGB,
                or RGBA. Outbound images that are 5 to 25 MB are sent as a link.</p>
            </td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes, up to 5 MB: .jpg, .png</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Documents</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes; file types and size limits vary by the type of interaction (service versus
              marketing).</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">
              <p>Yes, up to 30 MB inbound and 25 MB outbound: .pdf, .txt, .ppt, .pptx, .pps, .ppsx,
                .doc, .docx, .xls, .xlsx, .csv.</p>
              <p>Supported for inbound only: .zip, .tiff.</p>
              <p style="margin-bottom:0;">Outbound
                documents that are 16 to 25 MB or of type .pdf, .txt, .json, .xml, .csv, .ppsx, and .rtf
                are sent as a link.</p>
            </td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes, up to 100 MB via a public URL or 5 MB via Content Builder: .pdf</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Audio files</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes; file types and size limits vary by the type of interaction (service versus
              marketing).</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">
              <p>Yes, up to 16 MB inbound and 25 MB outbound: .aac, .amr.</p>
              <p>Supported for inbound only:
                .mp3, .ogg.</p>
              <p style="margin-bottom:0;">Only opus codecs are supported. Base audio/ogg isn’t supported. Outbound
                audio files that are 16 to 25 MB are sent as a link.</p>
            </td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes, up to 16 MB via a public URL or 5 MB via Content Builder: .mp4</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Video files</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes; file types and size limits vary by the type of interaction (service versus
              marketing).</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">
              <p>Yes, up to 16 MB inbound and 25 MB outbound: .mp4, .3gp.</p>
              <p style="margin-bottom:0;">Only H.264 video codec and
                AAC audio codec is supported. Videos with one audio stream or no audio stream are
                supported. Outbound video files that are 16–25 MB or of type .3gp are sent as a
                link.</p>
            </td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes, up to 16 MB via a public URL or 5 MB via Content Builder: .mp4</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">GIFs</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes, during service interactions (inbound only)</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes (inbound only)</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Enhanced links</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes, via messaging components (plain text only)</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Questions with options</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes, via messaging components</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes, via templates in Journey Builder</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Time selectors</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes, during service interactions</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes, via messaging components</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Forms</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes, during service interactions</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes, via messaging components (plain text only)</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Automated notifications</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes, via messaging components and flows</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes, via Journey Builder</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Payment requests</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes, during service interactions</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes, via messaging components (plain text only)</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Authentication requests</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes, via messaging components (plain text only)</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">Yes, via templates in Journey Builder</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e746 ">Right-to-left languages</td>

            <td data-label="Unified Messaging" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e749 ">Yes</td>

            <td data-label="Service Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e752 ">Yes</td>

            <td data-label="Marketing Cloud Engagement" class="slds-cell-wrap" style="vertical-align:top;" headers="d24447e755 ">No</td>

          </tr>
        </tbody>
      </table>

## Automated Responses

   
| Capability | Unified Messaging | Service Cloud | Marketing Cloud Engagement |
| --- | --- | --- | --- |
| Auto-responses | Yes, configured in Service channel settings and Journey Builder | [Yes](https://help.salesforce.com/s/articleView?id=service.livemessage_create_automated_responses.htm&language=en_US), after user sends an initial message, agent accepts a session, or session ends | [Yes](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_default_session_messages.htm&language=en_US), via default responses after user sends a non-keyword message |
| Keyword-based auto-responses | Yes, configured in Service channel settings and Journey Builder | [Yes](https://help.salesforce.com/s/articleView?id=service.livemessage_create_automated_responses.htm&language=en_US) | Yes |

## Security and Consent Management

   
| Capability | Unified Messaging | Service Cloud | Marketing Cloud Engagement |
| --- | --- | --- | --- |
| Sensitive data rules | Yes, during service interactions | Yes | No |
| Encryption at rest | Yes | Yes | Yes |
| Channel consent levels | Implicit opt-in, explicit opt-in | Implicit opt-in, explicit opt-in, double opt-in | Explicit opt-in |
| Customers can opt out | Yes | Yes | Yes |
| Edit Data Residency | Yes | No | No |