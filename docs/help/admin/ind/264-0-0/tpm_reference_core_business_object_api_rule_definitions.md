---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4591e462b3d73c70ca6c4e4ace5ed39bd14bb946affeabc7882fbb518e9e0c8f
title: Core Business Object API Rule Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_core_business_object_api_rule_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_core_business_object_api_rule_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b40b5b70f4533fe3eb1da23fd715243fde461d3fd4b339f5bb59cab72e0abc07
description: Trade Promotion Management includes some methods that are used to create Business Object (BO) API Workflow Steps. These steps are used to create the output JSON that's used during BO API Transaction creation and mass-copy promotion.
products:
  - Consumer Goods
release: "264"
---
# Core Business Object API Rule Definitions

Trade Promotion Management includes some methods that are used to create Business Object (BO) API Workflow Steps. These steps are used to create the output JSON that's used during BO API Transaction creation and mass-copy promotion.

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

## Generic Method

This method belongs to the PromotionBoApiCoreWorkflowSteps class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d82522e69">Method</th>
            <th class="slds-cell-wrap" scope="col" id="d82522e72">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e69">mapValues</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e72">
              <p>Maps values from the input to the output structure without any processing. The method can
                be used to map promotion values (mapPromotionValues) and tactic values
                (mapTacticValues).</p>
              <p>The method reads the value of the Maps To field and maps the field to the output fields.
                For instance, CG_Slogan_Language_1__c is an output field that's used to set the slogan for a
                promotion.</p>
              <p>The input properties of this method depend on the entity for which you use this
                method.</p>
              <div>
                <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d82522e98">Entity</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e101">Input Properties</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="Entity" headers="d82522e98">Promotion (create and update workflow)</td>
                    <td class="slds-cell-wrap" data-label="Input Properties" headers="d82522e101">
                      <ul>
                        <li>Slogan: Sets the slogan for a promotion.</li>

                        <li>Comment: Sets the comment for a promotion.</li>

                      </ul>

                    </td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="Entity" headers="d82522e98">Tactic</td>
                    <td class="slds-cell-wrap" data-label="Input Properties" headers="d82522e101">
                      <ul>
                        <li>Amount: Sets the tactic amount for a tactic.</li>

                        <li>CompensationModel: Sets the compensation model for a tactic.</li>

                        <li>.CreateDefaultConditions: Determines whether default&nbsp;Tactic Condition Creation
                          Definition&nbsp;(TCCD) records are created for a tactic via&nbsp;Tactic Template Condition
                          Creation Definition&nbsp;(TTCCD). If this field is set to&nbsp;true, the system creates default
                          TCCD records in addition to those records created via BO API. </li>

                      </ul>

                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can specify multiple fields as comma-separated values in the output.</div>
                        </div>
                      </div>

                    </td>
                  </tr>
                </tbody></table>
              </div>
            </td>
          </tr>
        </tbody></table>

## Promotion Methods

These methods belong to the PromotionBoApiCoreWorkflowSteps class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d82522e168">Method</th>
            <th class="slds-cell-wrap" scope="col" id="d82522e171">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e168">loadPromotionDefaults</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e171">
              <p>Loads promotion values. Based on the input, the method can load promotions in these
                ways:</p>
              <div>
                <ul>
                  <li>When a promotion ID or external ID&nbsp;is provided: The system loads the records of the
                    specified promotion. If the promotion and the external ID in the input don’t exist, then
                    the system creates a promotion with the same promotion and external ID as the input. </li>

                  <li>When no ID&nbsp;is provided: The system instantiates a new promotion with the record type
                    provided by the promotion template, which is a mandatory input. </li>

                </ul>
              </div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <ul>
                      <li>The promotion ID or external ID is a mandatory input for the update workflow, but an
                        optional input for the create workflow.&nbsp; </li>

                      <li>The system raises an exception if:<ul>
                          <li>The user doesn’t have access to the promotion template and promotion record. This
                            rule is applicable during promotion creation and update.</li>
                          <li>The promotion template is inactive. This rule is applicable only during promotion
                            creation wherein the promotion isn’t created. The rule isn’t applicable during promotion
                            update.</li>
                          <li>The user doesn’t have a valid&nbsp;promotion role.</li>
                        </ul>
                      </li>

                    </ul>

                  </div>
                </div>
              </div>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e168">setPromotionAnchor</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e171">
              <p>Checks the value of the promotion anchor. Depending on the&nbsp;anchor type&nbsp;of the promotion
                template, the promotion anchor can be customer, customer set, or null. </p>
              <div>
                <ul>
                  <li>setPromotionAnchor is run after&nbsp;loadPromotionDefaults. The method is run only during
                    promotion creation.</li>

                  <li>While running this method, the system raises an exception in these scenarios:</li>

                  <li>
                    <ul>
                      <li>The promotion template is invalid based on the&nbsp;anchor type&nbsp;of the promotion.</li>

                      <li>The customer has an invalid promotion role. Here, the promotion isn’t created. This
                        exception is raised only during promotion creation.</li>

                      <li>The input property is missing.</li>

                    </ul>

                  </li>

                </ul>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e168">setPromotionDates</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e171">
              <p>Sets the promotion dates (Date From, Date Thru, commit date, in-store dates, order dates,
                and shipment dates). </p>
              <p>The input properties are:</p>
              <div>
                <ul>
                  <li>.DateFrom</li>
                  <li>.DateThru</li>
                  <li>.CommitDate</li>
                  <li>.PlacementDateFrom</li>
                  <li>.PlacementDateThru</li>
                  <li>.OrderDateFrom</li>
                  <li>.OrderDateThru</li>
                  <li>.DeliveryDateFrom</li>
                  <li>.DeliveryDateThru</li>
                </ul>
                <p>During promotion creation, the&nbsp;Date From and Date Thru&nbsp;of a promotion are mandatory
                  inputs. The system raises an exception if these inputs are missing. </p>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e168">applyPromotionDateHandling</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e171">Applies automatic promotion date handling rules to new promotions. The method updates
              the promotion and tactic periods based on the&nbsp;Timeframe Determination Policy&nbsp;of the
              promotion, and is applicable only when the timeframe determination policy is set to&nbsp;Automatic
              Simple. <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You need the in-store dates of the promotion to apply the automatic promotion
                    date handling rules. Run applyPromotionDateHandling after&nbsp;setPromotionDates. To achieve
                    this, when&nbsp;adding&nbsp;Business Object API&nbsp;Workflow Steps to the Business Object API Workflows,
                    the workflow step that uses applyPromotionDateHandling is assigned a higher sort value
                    compared to the one using setPromotionDates. </div>
                </div>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e168">setPromotionCategories</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e171">Sets the promotion categories. During promotion creation, the system reads all the
              categories the user has access to, and adds a new entry with proper categories in the output
              JSON. When a promotion is created or updated, the system generates new records on promotion
              product share to store the categories to which the user has access.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e168">setPromotionSubAccounts</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e171">Takes the sub accounts associated with the anchor customer of the promotion and
              places the sub accounts in the promotion.<p>If the Sub Accounts Enabled option is set to
                True, this method sets the information of the sub accounts in the promotion.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e168">setPromotionParticipatingCustomers</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e171">
              <p>Sets the participating customer information for a promotion.</p>
              <p>If the Pushable option is set to True, this method sets the values of the Aggregation
                Category and Push Target Account Selection fields of the promotion. These fields aren’t
                visible on the UI.</p>
            </td>
          </tr>
        </tbody></table>

## BOPromotion Methods

These methods belong to the PromotionBoApiCopyCoreWorkflowSteps class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d82522e358">Method</th>
            <th class="slds-cell-wrap" scope="col" id="d82522e361">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">loadPromotionBOForCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">
              <p>Loads the promotion business object and copies the object's properties into the output
                object while mass copying promotions.</p>
              <p>The mandatory input property of this method is .Id, which refers to the promotion’s
                Salesforce ID or external ID.</p>
              <p>The system raises an exception if the promotion isn’t found or if the copyable option of
                the promotion template is set to False.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">loadPromotionAttachmentsForCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">
              <p>Loads the promotion attachments while mass copying promotions.</p>
              <p>The input properties of this method are: </p>
              <ul>
                <li>.Id: This mandatory input determines the promotion’s Salesforce ID or external ID. </li>

                <li>.CopyAttachments: This optional input determines whether to load the attachments.</li>

              </ul>

              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This method is applicable only if the .CopyAttachments property is set to True.</div>
                </div>
              </div>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">loadCategoryShareLO</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">Loads the details of category sharing for a promotion while mass copying
              promotions.<p>The mandatory input property of this method is .Id, which refers to the
                promotion’s Salesforce ID or external ID. The system raises an exception if the promotion
                isn’t found.</p>
              <p>This method is run based on this logic:</p>
              <div>
                <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d82522e424">If the Promotion Access Definition Policy of the sales organization
                      is---</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e426">and the anchor type of the promotion template is set to...</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e428">Ensure that the current user...</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="If the Promotion Access Definition Policy of the sales organization is---" headers="d82522e424">Combined Anchors</td>
                    <td class="slds-cell-wrap" data-label="and the anchor type of the promotion template is set to..." headers="d82522e426">Customer</td>
                    <td class="slds-cell-wrap" data-label="Ensure that the current user..." headers="d82522e428">Conforms to one of these criteria:<div>
                        <ul>
                          <li>Is an active or to-be-deactivated product manager with read or write access to all
                            categories of the anchor customer of the source promotion.</li>
                          <li>Is an active or to-be-deactivated product manager with read or write access to all
                            categories of the source promotion for all the customers that belong to the sales
                            org.</li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="If the Promotion Access Definition Policy of the sales organization is---" headers="d82522e424">Combined Anchors</td>
                    <td class="slds-cell-wrap" data-label="and the anchor type of the promotion template is set to..." headers="d82522e426">Customer Set</td>
                    <td class="slds-cell-wrap" data-label="Ensure that the current user..." headers="d82522e428">Conforms to one of these criteria:<div>
                        <ul>
                          <li>
                            <p>Is an active or to-be-deactivated product manager with read or write access to all
                              categories of the source promotion for at least one customer that belongs to the
                              anchor customer set.</p>
                          </li>
                          <li>
                            <p>Is an active or to-be-deactivated product manager with read or write access to all
                              categories of the source promotion for all the customers that belong to the sales
                              org.</p>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="If the Promotion Access Definition Policy of the sales organization is---" headers="d82522e424">Independent Anchors</td>
                    <td class="slds-cell-wrap" data-label="and the anchor type of the promotion template is set to..." headers="d82522e426">NA</td>
                    <td class="slds-cell-wrap" data-label="Ensure that the current user..." headers="d82522e428">Is an&nbsp;active&nbsp;or&nbsp;to-be-deactivated&nbsp;product manager&nbsp;with read or write access to
                      all categories for all the customers that belong to the sales org.</td>
                  </tr>
                </tbody></table>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">resetPromotion</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">
              <p>Resets the promotion structure to insert as a new one.</p>
              <p>This method sets the values of these output fields:</p>
              <ul>
                <li>originalId: Promotion ID</li>

                <li>Id: null</li>

                <li>External Id: Empty</li>

                <li>Phase: Planning</li>

                <li>Active: Value of the Active Policy option</li>

                <li>Is Frozen: False</li>

                <li>Is Locked: False</li>

                <li>Scenario 1 / Scenario 5 parameters: Empty</li>

                <li>Scenario 1 / Scenario 5 manual inputs: Empty</li>

                <li>Selected Scenario: 1 (default)</li>

                <li>Trade Calendar Color Codes and Transparency: Set based on a predefined logic</li>

                <li>Slogan: Set based on a predefined formula</li>

                <li>KPI Value 1/4: Empty</li>

                <li>Push in Progress: Empty</li>

                <li>Version: Empty</li>

                <li>Version Synced Off Platform: Empty</li>

                <li>Outdated Staging Records: No</li>

                <li>Lock Deletion: False</li>

                <li>Effective Categories: Empty</li>

                <li>Effective Brands: Empty</li>

                <li>Parent Promotion: Empty</li>

                <li>Aggregation Category: If Is Pushable or Is Derivable is set to True, the system sets a
                  unique identifier on this field; else this field is empty.</li>

                <li>flags: c</li>

                <li>__ObjectStatus: New</li>

              </ul>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">movePromotionTimeframe</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">
              <p>Advances the promotion dates by the specified number of years.</p>
              <p>This method is used during mass copy of promotions to set the values of these promotion
                and tactic dates:</p>
              <div>
                <ul>
                  <li>Promotion Dates:<ul>
                      <li>Date From and Date Thru</li>
                      <li>Commit date</li>
                      <li>Reference date</li>
                      <li>Shipment dates</li>
                      <li>Order dates</li>
                      <li>In-store dates</li>
                      <li>Custom date range</li>
                    </ul>
                  </li>

                  <li>
                    <p>Tactic Dates:</p>
                    <ul>
                      <li>Date From and Date Thru</li>

                      <li>Shipment dates</li>

                      <li>In-store dates</li>

                      <li>Custom date range</li>

                    </ul>

                  </li>

                </ul>
              </div>
              <p>The optional input property of this method, .AddYears, determines the number of years by
                which to move the promotion dates. This method sets the promotion dates based on the offset
                defined in this input property and calculates the offset years based on the value of the
                Mass Copy Start Date option.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the .AddYears property isn't set, the promotion dates are advanced by one
                    year.</div>
                </div>
              </div>

              <p>After the dates are changed, the system validates that the selected customer or customer
                set is valid for the new promotion period.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">managePromotionProductFilterCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">
              <p>Filters the product filter criteria by removing products that are no longer valid for the
                promotion period. This method is used during mass copy of promotions.</p>
              <p>This method sets the output based on this logic:</p>
              <ul>
                <li>
                  <p>If the relevant promotion template doesn’t include products as part of the Copied
                    Components, an empty filter criteria is set on the output.</p>
                </li>

                <li>
                  <p>Otherwise, this method evaluates the promotion template’s Consider Account Product List
                    and Consider Product KAM status options to determine valid manual products. Manual
                    products that don’t pass this criteria are removed from the product filter criteria. The
                    filtered manual products are set as the new value of the filter criteria on the
                    output.</p>
                </li>

              </ul>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">manageParticipatingCustomersCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">
              <p>Identifies and removes invalid customers from the list of participating customers in the
                target promotion period during mass copy of promotions.</p>
              <p>If the promotion template isn’t pushable, this method sets the Promotion Push Target
                Account Selection field to empty. This field isn’t visible on the UI. Otherwise, for each
                participating customer, the method evaluates these criteria:</p>
              <ul>
                <li>
                  <p>The customer is below the anchor customer of the promotion in the trade org hierarchy at
                    the commit date of the target promotion.</p>
                </li>

                <li>
                  <p>The customer has a valid promotion role for the complete time frame (Date From - Date
                    Thru) of the target promotion.</p>
                </li>

                <li>
                  <p>The Account Plan Type of the customer is set to Plan.</p>
                </li>

              </ul>

              <p>The system classifies the customers that don’t meet any of these criteria as invalid
                customers and removes them from the list of participating customers.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For all valid customers, the system copies the Included option from the source
                    promotion to target promotions.</div>
                </div>
              </div>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">manageSubAccountsCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">
              <p>Identifies and removes invalid sub accounts from the list of sub accounts in the target
                promotion time frame during mass copy of promotions.</p>
              <p>This method sets the output based on this logic:</p>
              <div>
                <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d82522e723">If the Sub Accounts Enabled option of the promotion template is set
                      to...</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e726">then...</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="If the Sub Accounts Enabled option of the promotion template is set to..." headers="d82522e723">False</td>
                    <td class="slds-cell-wrap" data-label="then..." headers="d82522e726">This method sets the Promotion Sub Accounts Selection and Promotion Volume
                      Percent options as empty. These fields aren’t visible on the UI.</td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="If the Sub Accounts Enabled option of the promotion template is set to..." headers="d82522e723">True</td>
                    <td class="slds-cell-wrap" data-label="then..." headers="d82522e726">For each&nbsp;sub account, this method checks that the customer is a valid sub account
                      to the anchor customer on the commit date of the target promotion. After that, the system
                      removes the invalid sub accounts and recalculates the value of&nbsp;Promotion Volume
                      Percent&nbsp;using summation by considering the percentage of volumes for only the selected
                      remaining customers.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For all valid sub accounts, the system copies the Included
                            option from the source promotion to target promotions.</div>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody></table>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e358">manageManualInputCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e361">
              <p>Manages manual inputs during mass copy of promotions.</p>
              <p>This method sets the output based on this logic:</p>
              <div>
                <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d82522e770">If manual inputs are...</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e772">then...</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="If manual inputs are..." headers="d82522e770">Not included in&nbsp;Copied Components</td>
                    <td class="slds-cell-wrap" data-label="then..." headers="d82522e772">An empty value is set on Promotion Manual Input field. This field isn’t visible
                      on the UI.</td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="If manual inputs are..." headers="d82522e770">Included in&nbsp;Copied Components</td>
                    <td class="slds-cell-wrap" data-label="then..." headers="d82522e772">
                      <p>This method copies only the copyable measure codes. The method also adjusts the manual
                        input periods and takes care of these aspects:</p>
                      <ul>
                        <li>If the source promotion includes manual inputs for a product that's no longer valid
                          for the target promotion, the manual inputs for that product aren’t applied.</li>
                        <li>If the source promotion includes manual inputs for a tactic that isn’t copied to the
                          target promotion, the manual inputs for that tactic aren’t applied. A tactic isn't
                          copied if it isn’t included in copied components or if it has an inactive tactic
                          template.</li>
                      </ul>
                    </td>
                  </tr>
                </tbody></table>
                <p>Copies the manual input relevant for the nth week or period of the source
                  promotion to the nth week or period of the target promotion. If the source promotion has a
                  greater number of weeks or periods than the target promotion, the manual inputs of extra
                  weeks or periods of the source promotion are lost. But if the source promotion has a lesser
                  number of weeks or periods than the target promotion, then no values are copied to the extra
                  weeks or periods of the target promotion.</p>
              </div>
            </td>
          </tr>
        </tbody></table>

## Tactic Methods

These methods belong to the PromotionBoApiCoreWorkflowSteps class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d82522e809">Method</th>
          <th class="slds-cell-wrap" scope="col" id="d82522e812">Description</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Method" headers="d82522e809">
            <p>loadTacticDefaults</p>
          </td>
          <td class="slds-cell-wrap" data-label="Description" headers="d82522e812">
            <p>Loads tactic values during tactic creation and update. Based on the input, the method can
              load tactics in these ways: </p>
            <ul>
              <li>
                <p>When a tactic ID or external ID (optional input) is provided, the system loads the
                  records of the specified tactic. If the tactic ID or external ID that's provided in the
                  input doesn’t exist, the system creates a tactic with the same tactic or external ID that's
                  provided in the input. </p>
              </li>

              <li>
                <p>When no ID is provided, the system instantiates a new tactic with the record type
                  provided by the tactic template, which is a mandatory input. </p>
              </li>

            </ul>

            <p>This method also sets the value of the product filters as the output in this manner:</p>
            <div>
              <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <thead class="slds-text-title_caps ">
                  <tr><th class="slds-cell-wrap" scope="col" id="d82522e853">If the Filter_Criteria property is...</th>
                  <th class="slds-cell-wrap" scope="col" id="d82522e856">Then...</th>
                </tr></thead>
                <tbody><tr class="">
                  <td class="slds-cell-wrap" data-label="If the Filter_Criteria property is..." headers="d82522e853">Defined for the parent promotion</td>
                  <td class="slds-cell-wrap" data-label="Then..." headers="d82522e856">The value of this property is used to set the value of the product
                    filters.</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="If the Filter_Criteria property is..." headers="d82522e853">Not defined for the parent promotion</td>
                  <td class="slds-cell-wrap" data-label="Then..." headers="d82522e856">An empty filter criteria is generated.</td>
                </tr>
              </tbody></table>
            </div>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                  <ul>
                    <li>During tactic creation and update, the system raises an exception if:<ul>
                        <li>The user doesn’t have access to the tactic template or tactic record. </li>
                        <li>The tactic template isn’t specified. </li>
                      </ul>
                    </li>

                    <li>If the tactic template is inactive or isn’t associated with the promotion template, the
                      system raises an exception during promotion creation and the promotion isn’t created. No
                      exception is raised on promotion update.  </li>

                    <li>The tactic ID or external ID is a mandatory input for the Update workflow, but an
                      optional input for the Create workflow. </li>

                  </ul>

                </div>
              </div>
            </div>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Method" headers="d82522e809">
            <p>setTacticDates</p>
          </td>
          <td class="slds-cell-wrap" data-label="Description" headers="d82522e812">
            <p>Sets the tactic dates (Date From, Date Thru, instore, and shipment) when a tactic is
              created or updated.</p>
            <p>The input properties of this method are:</p>
            <ul>
              <li>.DateFrom</li>

              <li>
                <p>.DateThru</p>
              </li>

              <li>
                <p> .InStoreDateFrom</p>
              </li>

              <li>
                <p>.InStoreDateThru</p>
              </li>

              <li>
                <p>.ShipmentDateFrom</p>
              </li>

              <li>
                <p>.ShipmentDateThru</p>
              </li>

            </ul>

            <p>During tactic creation, if no values exist in the input, the equivalent values are copied
              from the promotion. During tactic update, the missing values remain untouched.</p>
          </td>
        </tr>
      </tbody></table>

## LOTactic Methods

These methods belong to the PromotionBoApiCopyCoreWorkflowSteps class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d82522e977">Method</th>
            <th class="slds-cell-wrap" scope="col" id="d82522e980">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e977">loadTacticsLOForCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e980">
              <p>Loads the promotion tactic list while mass copying promotions. The method removes all the
                tactic records with an inactive tactic template.</p>
              <p>The mandatory input property is .Id, which refers to the promotion’s Salesforce ID or
                external ID.</p>
              <p>The system raises an exception if the promotion isn’t found.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This method is applicable only if the relevant promotion template includes tactics as a
                    part of the&nbsp;Copied Components. </div>
                </div>
              </div>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e977">resetTactic</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e980">
              <p>Resets the tactic structure to insert the structure as new.</p>
              <p>The method sets the values of these output fields:</p>
              <ul>
                <li>
                  <p>originalId: Tactic ID</p>
                </li>

                <li>
                  <p>Id: New temporary ID</p>
                </li>

                <li>
                  <p>External Id: Empty</p>
                </li>

                <li>
                  <p>Effective Categories: Empty</p>
                </li>

                <li>
                  <p>Effective Brands: Empty</p>
                </li>

                <li>
                  <p>Scenario Participation: Empty</p>
                </li>

                <li>
                  <p>Parent Tactic: Empty</p>
                </li>

                <li>
                  <p>KPI Value 1–4: Empty</p>
                </li>

                <li>
                  <p>Aggregation Category: If the Pushable or Derivable option is set to True, then a unique
                    identifier is set on this field. Otherwise, this field is empty.</p>
                </li>

                <li>
                  <p>flags: c</p>
                </li>

                <li>
                  <p>__ObjectStatus: NEW</p>
                </li>

                <li>
                  <p>Create Default Conditions: False</p>
                </li>

              </ul>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e977">manageTCCDsLOForCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e980">
              <p>Copies the&nbsp;Tactic Condition Creation Definition&nbsp;(TCCD) records from the source promotion
                tactics to the target promotion tactics. The method uses the current BO Promotion output
                JSON as the input to retrieve the details of relevant tactics and fetch the related TCCD
                records. </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <ul>
                      <li>This method is applicable only if the relevant promotion template includes tactics as a
                        part of the Copied Components.</li>

                      <li>Run loadTacticsLOForCopy and resetTactic methods before this method. Otherwise, the
                        system raises an exception. To achieve this, ensure that the sort value of this method is
                        greater than the sort values of the loadTacticsLOForCopy and resetTactic methods.</li>

                    </ul>

                  </div>
                </div>
              </div>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e977">manageTacticProductFilterCopy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e980">
              <p>Filters the product criteria by removing products that are no longer valid for the
                promotion period while mass copying promotions.</p>
              <p>This method sets the output based on this logic:</p>
              <ul>
                <li>
                  <p>If the relevant promotion template doesn’t include products as part of the Copied
                    Components, an empty filter criteria is set on the output.</p>
                </li>

                <li>
                  <p>Otherwise, this method evaluates the promotion template’s Consider Account Product List
                    and Consider Product KAM status to determine valid manual products. Manual products that
                    don’t pass this criteria are removed from the product filter criteria. The filtered manual
                    products are set as the new value of the filter criteria on the output.</p>
                </li>

              </ul>

            </td>
          </tr>
        </tbody></table>

## Product Method

This method belongs to the PromotionBoApiCoreWorkflowSteps class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d82522e1168">Method</th>
            <th class="slds-cell-wrap" scope="col" id="d82522e1171">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e1168">setProductFilter</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e1171">
              <p>Sets the product filter criteria provided in the input to the promotion’s filter criteria
                value.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Provide the filter criteria at the promotion level in the input JSON. You can’t add
                    products individually to tactics.</div>
                </div>
              </div>

              <p>The input properties of this method are:</p>
              <ul>
                <li>
                  <p>.IncludedProducts[*]: Determines the external IDs of the products to include</p>
                </li>

                <li>
                  <p>.ExcludedProducts[*]: Determines the external IDs of the products to exclude</p>
                </li>

                <li>
                  <p>.Criteria.Category[*]: Determines the external IDs of the categories to include</p>
                </li>

                <li>
                  <p>.Criteria.Subcategory[*]: Determines the external IDs of the subcategories to
                    include</p>
                </li>

                <li>
                  <p>.Criteria.Brand[*]: Determines the external IDs of the brands to include</p>
                </li>

                <li>
                  <p>.Criteria.Package[*]: Determines the external IDs of the packages to include</p>
                </li>

                <li>
                  <p>.Criteria.Flavor[*]: Determines the external IDs of the flavors to include</p>
                </li>

              </ul>

              <p>Each input property accepts only string values with a maximum of 40 characters.</p>
              <p>The Maps To field includes the name of the field on which the filter criteria is set. Each
                criteria property is mapped to the Salesforce object field that represents it.</p>
              <p>For instance, the .Criteria.Brand [*] property is mapped to the Brand__c field in the core
                application as:</p>
              <p>".Criteria.Brand[*]" =&gt; "brand__c"</p>
              <p>Projects can map their own customized fields to each property.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <ul>
                      <li>
                        <p>The system raises an exception if the IDs of the brand, category, or products (included
                          and excluded) aren’t accessible.</p>
                      </li>

                      <li>If the BOM Handling field of the promotion template that's passed in the input is set
                        to Exclude BOMs, the system: <ul>
                          <li>
                            <p>Sets the Is Bill of Material filter to False for the dynamic products.</p>
                          </li>
                          <li>
                            <p>Validates if the BOM flag is set to False for the manual products included in the
                              input</p>
                          </li>
                        </ul>
                      </li>

                    </ul>

                  </div>
                </div>
              </div>

              <p>In the product filter criteria, when you add multiple categories, include at least one
                brand corresponding to each category for the selection to be valid. When you add multiple
                categories and one or more brands of one category and no brand of the other category, the
                category for which no brands are included is ignored by the system and not included in the
                promotion. To avoid this, include all the brands of each product category in the input.</p>
            </td>
          </tr>
        </tbody></table>

## Manual Input Method

This method belongs to the PromotionBoApiCoreWorkflowSteps class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d82522e1297">Method</th>
            <th class="slds-cell-wrap" scope="col" id="d82522e1300">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e1297">handleManualInputs</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e1300">
              <p>Handles the list of manual inputs provided by the user at product,&nbsp;component, promotion,
                or tactic total level.</p>
              <p>The input properties of this method are: </p>
              <ul>
                <li>[*].KPI: Specifies the KPI name to be set. The method accepts only string values with a
                  maximum of 80 characters.</li>

                <li>[*].Value: Specifies the value to be set to the KPI. The method accepts only numeric
                  values.</li>

                <li>[*].Product: Specifies the product ID to set the KPI value to. If not set, the KPI value
                  is set as the total value for the promotion or tactic. If the manual input is for a&nbsp;BOM
                  component, this parameter specifies the product ID of the&nbsp;parent product&nbsp;(BOM header) of
                  the BOM component. In both cases, specify the product ID as Salesforce ID or external ID. </li>

                <li>[*].Component: Specifies the product ID of the&nbsp;child product&nbsp;(BOM component). Specify
                  the product ID as Salesforce ID or external ID. This parameter is applicable only for
                  manual inputs of BOM components.</li>

              </ul>

              <p>When the&nbsp;BOM Scope&nbsp;of the&nbsp;input KPI&nbsp;contains&nbsp;Component, the system sets the&nbsp;KPI value&nbsp;as
                the total value of the corresponding product, component, promotion, or tactic in this
                manner:</p>
              <div>
                <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d82522e1341">If the input JSON contains a value for...</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e1344">the system...</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="If the input JSON contains a value for..." headers="d82522e1341">Product&nbsp;(header) and&nbsp;component</td>
                    <td class="slds-cell-wrap" data-label="the system..." headers="d82522e1344">Sets the KPI value as the total value of the corresponding component.</td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="If the input JSON contains a value for..." headers="d82522e1341">Only product</td>
                    <td class="slds-cell-wrap" data-label="the system..." headers="d82522e1344">Sets the KPI value as the total value of the corresponding product.</td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="If the input JSON contains a value for..." headers="d82522e1341">Neither product nor component</td>
                    <td class="slds-cell-wrap" data-label="the system..." headers="d82522e1344">Sets the KPI value as the total value at the corresponding promotion or tactic
                      level depending on the&nbsp;object scope&nbsp;of the KPI.</td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="If the input JSON contains a value for..." headers="d82522e1341">Component but not product</td>
                    <td class="slds-cell-wrap" data-label="the system..." headers="d82522e1344">Raises an exception.</td>
                  </tr>
                </tbody></table>
              </div>
              <p>Depending on whether&nbsp;Scenario Planning&nbsp;is enabled, these options are possible:</p>
              <div>
                <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d82522e1396">Scenario Planning Status</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e1399">Action</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="Scenario Planning Status" headers="d82522e1396">Enabled</td>
                    <td class="slds-cell-wrap" data-label="Action" headers="d82522e1399">
                      <ul>
                        <li>The system adds manual inputs for a KPI with promotion object scope to the manual
                          input field of the active scenario and to the manual calculation input field of the
                          promotion.</li>

                        <li>The system adds manual inputs for a KPI with promotion tactic object scope to the
                          manual calculation input field of the promotion.</li>

                      </ul>

                    </td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="Scenario Planning Status" headers="d82522e1396">Disabled</td>
                    <td class="slds-cell-wrap" data-label="Action" headers="d82522e1399">The system adds manual inputs for a KPI with promotion or promotion tactic object
                      scope to the manual calculation input field of the promotion.</td>
                  </tr>
                </tbody></table>
              </div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The system validates these conditions on the input parameters and raises exceptions if
                    the conditions aren’t met:<ul>
                      <li>The KPI is the Editable or Editable Calculated record type.</li>
                      <li>The KPI has the edit mode set to All or Total, object scope set to Promotion or
                        Promotion Tactic, and fixed totals set to False.</li>
                      <li>The KPI is included in the KPI set that's linked to the corresponding promotion
                        template.</li>
                      <li>If the KPI is of the Editable Calculated record type and a part of a Compound KPI,
                        ensure that the compound main of the KPI is set to True.</li>
                      <li>If the parent object is a promotion, ensure that the KPI is of promotion level. If the
                        parent object is a tactic, ensure that the KPI is of tactic level.</li>
                      <li>
                        <p>The product is valid (the product exists) for the sales org.</p>
                      </li>
                      <li>
                        <p>If the BOM Handling option of the corresponding promotion template is set to Exclude
                          BOMs, the BOM field of the product is set to False.</p>
                      </li>
                      <li>
                        <p>If the BOM scope of the KPI contains Component, the system additionally validates
                          that:</p>
                        <ul>
                          <li>
                            <p>The KPI is of the Editable record type.</p>
                          </li>
                          <li>
                            <p>The BOM Handling option of the corresponding promotion template is set to Consider
                              BOMs.</p>
                          </li>
                          <li>
                            <p>The product and component parameters of the input isn't empty.</p>
                          </li>
                          <li>
                            <p>The specified BOM component is valid (the BOM component product exists) for the sales
                              org.</p>
                          </li>
                          <li>
                            <p>The product part that links the BOM component and the BOM header exists in the
                              system.</p>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

            </td>
          </tr>
        </tbody></table>

## Tactic Condition Creation Definition Method

This method belongs to the PromotionBoApiCoreWorkflowSteps class.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d82522e1490">Method</th>
            <th class="slds-cell-wrap" scope="col" id="d82522e1493">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Method" headers="d82522e1490">SetTacticConditionCreationDefinitions</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d82522e1493">Creates&nbsp;Tactic Condition Creation Definition&nbsp;(TCCD) records when a new promotion is
              created and updates TCCD records when a promotion is updated. <p>The input properties of this
                method are: </p>
              <ul>
                <li>
                  <p>[*].SourceKPI</p>
                </li>
                <li>
                  <p>[*].AdditionalKPI1/2/3</p>
                </li>
                <li>
                  <p>[*].ProductLevel</p>
                </li>
                <li>
                  <p>[*].MeasureCode</p>
                </li>
                <li>
                  <p>[*].Maintenance</p>
                </li>
                <li>
                  <p>[*].ChangeRule</p>
                </li>
                <li>
                  <p>[*].Targets</p>
                </li>
                <li>
                  <p>[*].AllowedProductLevels</p>
                </li>
                <li>
                  <p>[*].DuplicateCheck</p>
                </li>
                <li>
                  <p>[*].UniqueMeasureCode</p>
                </li>
              </ul>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                    <ul>
                      <li>
                        <p>The source KPI is a mandatory input for the Create workflow and the system raises an
                          exception if the KPI isn’t defined in the input. In case of the Update workflow, none of
                          the inputs are mandatory.</p>
                      </li>
                      <li>
                        <p>The system raises an exception if the source KPI isn’t included in the KPI set that's
                          linked to the corresponding promotion template.</p>
                      </li>
                      <li>
                        <p>During the update workflow, the system uses the unique measure code field in the input
                          to identify the TCCD record to update.</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <p>This table lists the different scenarios that the system can encounter:</p>
              <div>
                <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d82522e1553">Workflow</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e1555">If...</th>
                    <th class="slds-cell-wrap" scope="col" id="d82522e1557">then...</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="Workflow" headers="d82522e1553">Create</td>
                    <td class="slds-cell-wrap" data-label="If..." headers="d82522e1555">The mandatory fields of the TCCD object (Duplicate Check,&nbsp;Change Rule,&nbsp;Target,
                      and&nbsp;Maintenance) aren’t defined in the input</td>
                    <td class="slds-cell-wrap" data-label="then..." headers="d82522e1557">For the Duplicate Check, Change Rule, and Target fields, the system uses the
                      values defined in the&nbsp;TTCCD&nbsp;record that's created for the corresponding tactic template.
                      If multiple TTCCD records exist, the system determines the fallback TTCCD record in this manner:<ul>
                        <li>If the corresponding tactic template has a TTCCD record with the source KPI and
                          measure code matching the ones provided in the input, the system uses that TTCCD
                          record.</li>
                        <li>If the corresponding tactic template has TTCCD records with the source KPI matching
                          the one provided in the input, the system uses the first found TTCCD record with the
                          matching source KPI.</li>
                        <li>If the corresponding tactic template doesn’t have any TTCCD record that meets the
                          conditions, the system uses the first found TTCCD record.</li>
                      </ul>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If no TTCCD records exist for the corresponding tactic template, the system
                            uses the default value of the fields in the TCCD object.</div>
                        </div>
                      </div>
                      <p>For the Maintenance
                        field, the system uses the&nbsp;maintenance&nbsp;value that's defined in the tactic. If
                        maintenance value isn’t available in the tactic, the system uses the default value of
                        the maintenance field in the TCCD object.</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="Workflow" headers="d82522e1553">Update</td>
                    <td class="slds-cell-wrap" data-label="If..." headers="d82522e1555">The&nbsp;unique measure code&nbsp;isn’t defined in the input </td>
                    <td class="slds-cell-wrap" data-label="then..." headers="d82522e1557">The system creates a TCCD record.</td>
                  </tr>
                </tbody></table>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Run the&nbsp;mapTacticValues&nbsp;method before this method. Ensure that the&nbsp;sort&nbsp;value of this
                      method is greater than the sort value of the mapTacticValues method.</div>
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody></table>