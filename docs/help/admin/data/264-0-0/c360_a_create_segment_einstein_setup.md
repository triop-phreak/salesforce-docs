---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 755368c6f72164bc8eab4d630a5ce0488b1784777e7c5170c1bd0c7c93d10a69
title: Set Up Your Data for Einstein Segments in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_segment_einstein_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d1f84333c4b42279489707c63b4d84ae4fb174bb665a50ada3040dd926d7072
description: To get proper results when creating an Einstein segment, make sure that your data is prepared correctly.
products:
  - Data 360
release: "264"
---
# Set Up Your Data for Einstein Segments in Data 360

To get proper results when creating an Einstein segment, make sure that your data is prepared correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d210569e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210569e67 ">To set up data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210569e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Run an identity resolution ruleset to create a Unified Individual data model object (DMO) prior to creating an Einstein segment.
2. Verify that your Unified Individual DMO contains at least 10 unified individual records.
3. If you want to include data in DMOs other than Unified Individual, the DMOs must be related to the Unified Individual DMO.
4. Make sure that your field names and DMO names are descriptive.
5. Refine your metadata with Metadata Studio.
    
    Einstein Segment Creation results are optimized with Einstein Data Prism. To get the best results with Einstein Data Prism, review the generated descriptions for objects and fields, enter in missing descriptions, and omit objects from the data source. See [Einstein Data Prism](https://help.salesforce.com/s/articleView?id=ai.generative_ai_prism.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Unify Source Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_source_profiles.htm&language=en_US)