---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2243656461ed5d9c133f7af2deb117b8131cb0874e8012589e6318c1e8772b15
title: Custom Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_create_custom_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_create_custom_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff72375294e0a85b590c4009cd3369138862d9a31eea2bf78e67518d54188605
description: Custom Actions extend the Life Sciences Cloud mobile app by opening external URLs, launching installed apps, or sending prompts to Agentforce from record pages.
products:
  - Life Sciences
release: "264"
---
# Custom Actions

Custom Actions extend the Life Sciences Cloud mobile app by opening external URLs, launching installed apps, or sending prompts to Agentforce from record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Configure Custom Actions in the Admin Console. You can pass account object data as custom parameters. For example, set `Target Parameters` to `q={Account.Name}` to pass the account name to a URL.

Examples of Custom Actions include View Online, Open External App, Search Google, Search PubMed, and Search Clinical Trials.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To show a Custom Action on a record page, create a corresponding Standard Action and add it to the page layout. Make sure that the Standard Action's **Name** matches the Custom Action's **Quick Action** field. Custom Actions on custom pages, such as the home page and Next Best Customer, don't require a Standard Action.

## Action Types

 
| Action Type | Description |
| --- | --- |
| App | Opens an external app installed on the device, such as Slack or iOS Calendar. |
| URL | Opens an internal or external URL. Supports custom parameters. |
| Utterance | Sends a predefined prompt to Agentforce. |

## Target Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41987e149">Target</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41987e152">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d41987e149 ">External</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41987e152 ">Used for URL actions. Opens the URL in Safari, outside the app.</td>

          </tr>
          <tr class="">
            <td data-label="Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d41987e149 ">Internal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41987e152 ">
              <ul>
                <li>Used for URL actions. Opens the URL in a window within the Life Sciences Cloud
                  mobile app.</li>

                <li>Used for GoTo App actions. GoTo actions navigate users from the Visit record
                  page or list view directly to a specific section of Visit Engagement.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Entity Types (Location)

 
| Entity Type | Description |
| --- | --- |
| SObject | The action is available on the object defined in the Entity Name field. |
| Page | The action is available on a page. |
| Tab | The action is available on a tab. |
| Home Page | The action is available on the mobile app home page. |
| Generic Workflow | The action is available in a generic workflow context. |

#### See Also

- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&language=en_US)