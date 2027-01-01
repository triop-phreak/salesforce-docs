---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2153fad0d95fd98baaf1a2faa2cc3cc4292aad334197ee84a0cd6689385d2510
title: Save Assessment Questions to an Omniscript Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_a_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_a_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d95bf67de824a2b07d13e3d3490df6b192346d0ef2192488eb19b29e9aff9660
description: Create forms to collect information from customers, applicants, constituents, and other respondents. Discovery Framework uses Omnistudio, which provides a declarative way to create complex forms that use branching, rendering, and forking logic.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Save Assessment Questions to an Omniscript Form

Create forms to collect information from customers, applicants, constituents, and other respondents. Discovery Framework uses Omnistudio, which provides a declarative way to create complex forms that use branching, rendering, and forking logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5299e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5299e63 ">To create an Omniscript form:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5299e63 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, enter Assessment Questions, and then select **Assessment Questions**.
2. Change the list view to **All Assessment Questions**.
3. Click **Select Questions**.
4. Enter Omniscript details.
    1. In the Omniscript Details section, provide high-level metadata about your Omniscript such as Name, Language, Type, and SubType.
        
        The Type, SubType, and Language values combine to create a unique identifier that becomes the name of a compiled Omniscript Lightning web component. For example, an Omniscript in which Type=account, SubType=Create, and Language=English generates an LWC named accountCreateEnglish.
5. Create the steps in your form.
    
    Steps correspond to the questions in your form. You can group multiple questions in a single step. Also, you can create multiple steps in a single form.
    
    1. To create a step, click **Add Step**.
    2. To change the step title, click the edit icon on the step header, enter the step name, and then press Enter.
6. Search for questions, and then add them.
    
    The search engine looks for matches to the search term across assessment question records and assessment question version records. This table lists the searchable fields for the Assessment Question and Assessment Question Version objects.
    
     
    | Object | Searchable fields |
    | --- | --- |
    | Assessment Question | Developer Name |
    | Assessment Question Version | Question Text, Description, Response Values, Additional Information. |
7. Build the Omniscript.
    1. On the page header, click **Build Omniscript**.
        
        This operation creates an Omniscript that’s of type Discovery Framework for the form, and then opens the Omniscript in the Omniscript Designer on a new tab. You can use Omniscript Designer to build the layout of the form, configure the UI elements, define branching and rendering logic for the form, preview the form, and more.

Next, use Omniscript Designer to lay out and customize the form. To open an existing Omniscript in Omniscript Designer, from the App Launcher, find and select **Omniscripts**. Then click the required Omniscript.