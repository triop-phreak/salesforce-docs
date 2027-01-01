---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63645f64bf6648f91202238e1d58599772c964c638149664982ffd85e45312c1
title: Configure Automatic Content Tagging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_configure_auto_content_tagging.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_configure_auto_content_tagging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b0bd6e679b2567609b6ad3f83c223eae17a38800aba4451811453a7e2976e46
description: Automatically tag unstructured files and set a confidence threshold to control which detected tags Data 360 applies.
products:
  - Data 360
release: "264"
---
# Configure Automatic Content Tagging

Automatically tag unstructured files and set a confidence threshold to control which detected tags Data 360 applies.

### Required Editions

Content tagging runs when you build a search index for a selected object. If the object already has a search index, rebuild it to apply tagging. Saving your settings doesn’t tag existing content.

To create a search index, see [Create a Search Index Configuration with Easy Setup](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_easy_setup_search_index.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

To use automatic content tagging, your org must have the Dynamic Data Masking license and Einstein turned on. This license activates the security and governance policies Data 360 uses to classify and mask sensitive data. See [Data 360 Editions and Licenses](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Content tagging configuration isn't available in companion orgs because search index creation isn't supported there. In a companion org, users still query and write data using search indexes shared or synced from the primary org.

 
| User permission needed |   |
| --- | --- |
| To create a dynamic data masking policy: | Data Cloud Architect permission set |

To configure automatic content tagging:

1. In Data Cloud, go to the Data Governance tab.
2. In the left pane, under **Tag Assignments**, click **Content Tagging**.
3. Click **Edit**.
4. Select **Enable Automatic Content Tagging**.
5. From the **Objects Selected for Automatic Content Tagging** dropdown, select the objects to tag.
6. From the **Automatic Content Tagging Threshold** dropdown, select a confidence threshold. Data 360 assigns each detected tag a confidence score and applies tags at or above the selected threshold.
    - Low: Data 360 applies every detected tag, including low-confidence tags. This setting provides the highest coverage but requires more review for false positives.
    - Medium (default): Data 360 applies moderate- and high-confidence tags, balancing coverage and precision.
    - High: Data 360 applies only high-confidence tags. This setting reduces false positives but misses some relevant tags.
7. Click **Save Settings**.

**Start and Review Tagging**

To start tagging, create a search index for each selected object, or rebuild its existing search index. To correct a tag, edit its tagging rule and rebuild the search index.

To fine-tune detection for a tag, optionally add a free-text custom tagging rule to its taxonomy definition. In Taxonomy Builder, go to **Tags in Taxonomy**, select the tag, and click **Edit** or **Add Tagging Rules**. Without a custom rule, Data 360 still detects and applies tags.

To review tagging results, go to **Tags** > **Tag Manager** and select the search index for your UDLO. Review the unique tags, tags discovered, tags applied, and rows tagged (%) statistics to confirm tagging is working as expected before you build a masking policy.

To verify tags, inspect tagged chunks in Query Editor. Search for a known value in your data, such as a phone number or email address, and check the tags applied to each matching chunk.