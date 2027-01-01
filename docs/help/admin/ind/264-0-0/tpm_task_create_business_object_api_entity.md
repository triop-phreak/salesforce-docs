---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 812c8cb322504122d8d56884766b562536e9177d67abfdce9fd4263be4e10af6
title: Create the Business Object API Entity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_business_object_api_entity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_business_object_api_entity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9f68386befbbddeaf0bc7c7baf56f7c5df5756333863de169d0e1f87504f39a
description: Use the Business Object API Entity to hold the entity definitions for the Business Object APIs that are used in workflows and in input and output entities.
products:
  - Consumer Goods
release: "264"
---
# Create the Business Object API Entity

Use the Business Object API Entity to hold the entity definitions for the Business Object APIs that are used in workflows and in input and output entities. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

You can create only one Business Object API per object per sales org.

1. From the App Launcher, find and open **Business Object API Entity**.
2. On the Business Object API Entities home page, click **New**.
3. On the New Business Object API Entity page, provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60154e97">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60154e100">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e97 ">Business Object API Entity Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e100 ">The Business Object API Entity name.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e97 ">Location</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e100 ">The location of the entity: Input or Output.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e97 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e100 ">The description of the entity.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e97 ">Path</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e100 ">
                  <p>Defines the path of the entity with these structures:</p>
                  <ul>
                    <li>objectProperty.property </li>
                    <li>arrayProperty[*].property </li>
                    <li>property</li>
                    <li>arrayProperty[*]</li>
                    <li>An empty path (represents the root of the input object and is considered as a valid
                      path)</li>
                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                        <p>For a successful configuration, ensure that the path property adheres to the specified
                          structure:</p>
                        <div>
                          <ul>
                            <li>Mark the array property [*]&nbsp;at the end of the field name.</li>
                            <li>Ensure that the path property is a dot-separated list of fields. For example,
                              .AnchorAccount, .CommitDate.</li>
                            <li>Specify multiple paths by separating paths with a comma [,].</li>
                            <li>Validate the path before a record is saved; an error message appears if the path
                              doesn't match.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e97 ">Unique Key</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d60154e100 ">
                  <p>The unique key that holds the schema constraints.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field isn’t shown in the
                        UI.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
4. Save your changes.