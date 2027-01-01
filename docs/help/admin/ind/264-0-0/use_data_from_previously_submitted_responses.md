---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba93e737994ebb24d5ff9b0c385673cbd602c9d27a80b05a2f4b61f0197e9336
title: Use Data from Previously Submitted Responses in a Discovery Framework Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/use_data_from_previously_submitted_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.use_data_from_previously_submitted_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6ece8a3ae7b5d3e7cf0e20fbb88631fd990aae62cde9dc4d2f91049282389c0
description: Save your respondents the time and effort of entering responses to the same questions on different assessment forms. By adding the prefill integration procedure to an Omniscript, the form can access data from previously submitted assessments. Customize the prefill integration procedure to suit your needs.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use Data from Previously Submitted Responses in a Discovery Framework Omniscript

Save your respondents the time and effort of entering responses to the same questions on different assessment forms. By adding the prefill integration procedure to an Omniscript, the form can access data from previously submitted assessments. Customize the prefill integration procedure to suit your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4710e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4710e63 ">To add the Discovery Framework prefill integration procedure to an Omniscript
              form:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4710e63 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

The prefill integration procedure prefills all the questions for which data is available. To designate specific questions to prefill, you use a decision table and a different integration procedure. See [Prefill Assessment Questions with Previously Submitted Responses in a Discovery Framework Omniscript](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prefill_questions.htm&release=264.0.0&type=5 "Save your respondents the time and effort of entering responses to specific questions more than one time. Collect new responses for certain questions on assessment forms, and prefill other questions with data retrieved from previous assessment responses. To access data from previously submitted responses, activate the prefill assessment question decision table and the prefill with decision table integration procedure. Then set up Omniscripts to determine whether to prefill questions.").

1. From the Omnistudio Designer Build panel, under Actions, drag an **Integration Procedure Action** onto the canvas.
2. In Omniscript, click **Integration Procedure Action** to open the Properties panel.
3. In the Properties panel, in the Integration Procedure field, enter DiscoveryFramework\_Prefill and select **DiscoveryFramework\_Prefill** from the search list.
4. To customize the prefill flow, edit the DiscoveryFramework\_Prefill steps in Omnistudio.
    
    On the Omnistudio Integration Procedures page, expand DiscoveryFramework/Prefill Integration Procedure, and open the latest version.
    
    ![Selecting the Integration Procedure property to prefill data from previous responses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/discovery_framework_prefill_common.png)

#### See Also

- [_Industries Common Resources Developer Guide_: DiscoveryFramework\_Prefill Integration Procedure](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/discoveryframework_prefill_integration_procedure.htm)