---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca8a60e96a84fba3dd0de8da896a971b9883368b0e6ce1ca5f087cb677973089
title: Support Rep Experience for Channel-Object Linking (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/channel_object_linking_agent_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.channel_object_linking_agent_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd49fed7d582968b602b588b9b8c91b54eeb05059b45a93e57351f95a6df65fe
description: While the support rep is in a session with a user, a notification appears in the Lightning console when a rule takes place. The support rep can click the link in the notification to get more detail or perform other actions.
products:
  - Service Cloud
release: "264"
---
# Support Rep Experience for Channel-Object Linking (Beta)

While the support rep is in a session with a user, a notification appears in the Lightning console when a rule takes place. The support rep can click the link in the notification to get more detail or perform other actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Check out [Individual-Object Linking](https://help.salesforce.com/s/articleView?id=service.support_individual_object_linking_intro.htm&type=5&language=en_US) for a modernized, flexible solution. Individual-Object Linking associates lead, contact, employee, and person account records to voice calls, cases from Email-to-Case, and messaging sessions in all channels.

For example, let’s say you create a rule for text messages that links conversations to contact records. And you specify that the link occurs automatically when there’s one match. If a support rep speaks with someone at a phone number matching a contact’s number, the support rep’s notified that the conversation is linked automatically to that contact. The support rep can review the changes and optionally cancel the new link.

![Linking notification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/object_linking/service_channel_object_linking_agent_notification.png)

The following table describes all the possible scenarios and the default behavior for each scenario.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42033e85">Matches Found</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42033e88">Linking Logic (Specified During Rule Setup)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42033e91">Default Behavior</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42033e94">Additional Options</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Matches Found" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d42033e85 ">0</td>

            <td data-label="Linking Logic (Specified During Rule Setup)" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e88 ">Create Record and Link</td>

            <td data-label="Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e91 ">Record is automatically created and linked to channel interaction.</td>

            <td data-label="Additional Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e94 ">Support rep can link to a different record or unlink the auto-linked
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Linking Logic (Specified During Rule Setup)" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e88 ">Prompt Support Rep</td>

            <td data-label="Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e91 ">Support rep is prompted to search for or create a record to link to.</td>

            <td data-label="Additional Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e94 ">Support rep can cancel the action.</td>

          </tr>
          <tr class="">
            <td data-label="Matches Found" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d42033e85 ">1</td>

            <td data-label="Linking Logic (Specified During Rule Setup)" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e88 ">Auto-Link Record</td>

            <td data-label="Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e91 ">Record is automatically linked to channel interaction.</td>

            <td data-label="Additional Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e94 ">Support rep can link to a different record or unlink the auto-linked
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Linking Logic (Specified During Rule Setup)" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e88 ">Prompt Support Rep</td>

            <td data-label="Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e91 ">Support rep is prompted with the suggested record and can search for, or
              create, a different record to link to.</td>

            <td data-label="Additional Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e94 ">Support rep can cancel the action.</td>

          </tr>
          <tr class="">
            <td data-label="Matches Found" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e85 ">2 or more</td>

            <td data-label="Linking Logic (Specified During Rule Setup)" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e88 ">N/A</td>

            <td data-label="Default Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e91 ">Support rep is prompted with the suggested records and can search for, or
              create, a different record to link to.</td>

            <td data-label="Additional Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d42033e94 ">Support rep can cancel the action.</td>

          </tr>
        </tbody>
      </table>

The matching logic looks for contact records where the value in the phone number field corresponds to most of the digits in the caller’s phone number. It ignores the country code and matches the remaining digits.

For example, suppose that a customer with the US phone number 415-555-1234 calls your contact center. Your org has three contact records for this customer, and each record has a variant of the customer’s phone number:

- Contact record 1’s phone number is 415-555-1234.
- Contact record 2’s phone number is 1-415-555-1234.
- Contact record 3’s phone number is +1 415-555-1234.

The matching logic recognizes that these records match the caller’s number, so it suggests them as matches and prompts the support rep to link the call to the contact record. When a contact is matched with a Voice Call record, the Caller field or the Recipient field on the Voice Call record is updated depending on the call type. For inbound and transferred calls, the caller field is updated. For outbound and returned calls, the recipient field is updated.