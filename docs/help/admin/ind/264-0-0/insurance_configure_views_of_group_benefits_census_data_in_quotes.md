---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2104d44c8d75abfcbbd8060cad6ee79f13a24309f29bc04b5129298b4d67e292
title: Configure Views of Group Benefits Census Data in Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_views_of_group_benefits_census_data_in_quotes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_views_of_group_benefits_census_data_in_quotes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e77bcdc49206a958a9c81aa091b6a74935c00cd9bad4882688be404c9b886ab
description: Show insurance carrier administrators and brokers exactly the right vital statistics and details about uploaded census data. The Quote Census Lightning web component shows certain values by default. To customize views of census data, create field sets with standard and custom fields to suit your business needs.
products:
  - Insurance
release: "264"
---
# Configure Views of Group Benefits Census Data in Quotes

Show insurance carrier administrators and brokers exactly the right vital statistics and details about uploaded census data. The Quote Census Lightning web component shows certain values by default. To customize views of census data, create field sets with standard and custom fields to suit your business needs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important These customization options apply to the Group Census Member object in the Salesforce data model.

On Quote pages with the Quote Census Lightning web component, census summary information appears under Total Members.

![Census member and dependent counts that appear when you click the information icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_censustree_ttlmembers.png)

Census column data reflects the field data in your field set.

![Uploaded census member grid](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_censustree.png)

The Download Template action links to the spreadsheet template to use for census data uploads.

![Census member grid Download Template action item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_action_downloadtemplate.png)

You can also add the Quote Census Lightning web component (insGroupCensus) to a broker portal, and the Quote Census Lightning web component for OmniScripts (insOsGroupCensus) to OmniScripts.

1. From Setup, in Object Manager, find and select **Group Census Member**. Go to **Field Sets**, and then click **New**.
2. Create field sets with standard and custom fields to show in the Quote Census Lightning web component. Create separate field sets for:
    
    - Field mapping in census data uploads.
    - Columns of census data in the hierarchical tree view. Include both **First Name** and **Last Name** in this field set.
    - Census summary information.
        
        ![Group Census Member field set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_fieldset.png)
3. To use a custom spreadsheet template for census data uploads, edit the insOsFlowCensusTemplate static resource.
    
    In Setup, in the Quick Find box, enter Static Resources, and then select **Static Resources**. Next to **insOsFlowCensusTemplate**, click **Edit**. Then click **Choose File** and select a file to use as a spreadsheet template.
    
    ![insOsFlowCensusTemplate static resource settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_insosflowcensustemplate.png)
4. In Lightning App Builder, add Insurance Census to the Quote page. Add a custom tab, and then drop the **Insurance Census** component into it.
    
    Enter Insurance Census tab properties.
    
     
    | Property | Details |
    | --- | --- |
    | **Census Member Field Set name** | The name of the field set for field mapping in census data uploads |
    | **Tree Grid Fieldset Name New** | The name of the field set for columns of census data in the hierarchical tree view |
    | **Items per page** | Determines the number of employees to display on a page. The maximum number of employees per page is 15. |
    | **Census Summary Fieldset** | The name of the field set for census summary information |
    | **Census file template link** | /resource/insOsFlowCensusTemplate, the static resource that defines a spreadsheet template for census data uploads |
    
    ![Insurance Census tab settings for the Quote page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_quote_insurancecensustab_800.png)