---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f09ab6126a6715b51626bb1d88c0f085c0b69153e8d7396fecf3a26f898936fb
title: Extended Metadata (XMD) Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/reference/bi-xmd-reference.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 487e9e1d94446cf1f265dca98fa1c8209db3285ace57c04ec6bc43713bffa4c2
products:
  - CRM Analytics
---

# Extended Metadata (XMD) Reference

You can modify the XMD file to customize the formatting of dataset fields and field values that appear in Analytics lenses and dashboard widgets.

Any fields in the XMD that aren’t described in this document aren’t supported and must not be customized. Configuring unsupported fields might cause unexpected behavior. You also can’t export XMD. When saving XMD files, use UTF-8 format to be sure that Analytics visualizations correctly display international characters.

Almost all of the XMD functionality is now supported in the UI for editing datasets and lenses. The **Edit Dataset** page allows you to customize actions for the dataset, and the **Lenses Dataset Fields** section allows you to customize other actions.

- **[Dates in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-reference-dates.md)**


    Specify date conventions for Analytics dashboards and lenses.

- **[Dimensions and Derived Dimensions in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-reference-dimensions.md)**


    You can add an action menu to a dimension value in Analytics lens and dashboard charts and tables. Users can then open a record and perform record-level actions. The available XMD parameters are the same for dimensions and derived dimensions.

- **[Measures and Derived Measures in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-reference-measures.md)**


    You can specify the format and multiplier for each measure. The XMD parameters are the same for measures and derived measures.

- **[Organizations in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-reference-organizations.md)**


    If your datasets combine records from multiple Salesforce orgs, map Salesforce orgs to their URLs. Analytics uses these mappings to locate a record in a multi-org environment. The organizations section is used for opening links, not performing Salesforce actions.

- **[ShowDetailsDefaultFields in XMD](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-reference-showdetailsdefaultfields.md)**


    Specify the default fields that appear in a Analytics values table. You can override the defaults and show other fields when you create a values table.

**See Also**

- [Configure the XMD for a Dataset](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/task/bi-xmd-edit.md)
