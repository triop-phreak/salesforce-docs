---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37b8f02f92547cabe21328bc58d90757057763b4880aed360d480afa993febba
title: Create a Tactic Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_a_tactic_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_tactic_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c507fc941c51f1cbb684a62841c8de357e9e12a8081b7adfb7227e6dfdf291ef
description: You can create a tactic template by cloning an existing tactic template.
products:
  - Consumer Goods
release: "264"
---
# Create a Tactic Template

You can create a tactic template by cloning an existing tactic template.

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

1. From the App Launcher, find and select **Tactic Templates**.
2. On the Tactic Templates page, click **New**.
3. Enter these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <tbody><tr class="">
              <td class="slds-cell-wrap">
                <strong>Field</strong>
              </td>
              <td class="slds-cell-wrap">
                <strong>Description</strong>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong>Identification</strong>
              </td>
              <td class="slds-cell-wrap">-</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Tactic Template Name</td>
              <td class="slds-cell-wrap">Name of the tactic template.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Tactic Type</td>
              <td class="slds-cell-wrap">Type of tactic. The options are:<a name="tpm_task_create_a_tactic_template__ul_rqn_cml_tsb"><!-- --></a>
                <ul id="tpm_task_create_a_tactic_template__ul_rqn_cml_tsb">
                  <li>Display</li>
                  <li>DisplayPerAbs</li>
                  <li>PriceReduction</li>
                  <li>PriceReductionPerAbs</li>
                </ul>
                <p>The default value is Display.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Sales Org</td>
              <td class="slds-cell-wrap">Sales organization to which the tactic template belongs. After you create a tactic
                template, you can't change this value.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Active</td>
              <td class="slds-cell-wrap">Indicates whether the template is active. You can use only active templates to
                create tactics.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Order Relevant</td>
              <td class="slds-cell-wrap">Indicates whether the tactic template is relevant for use in Field Sales Management.
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="tpm_task_create_a_tactic_template__note_vx4_fml_tsb"><a name="tpm_task_create_a_tactic_template__note_vx4_fml_tsb"><!-- --></a><span class="slds-text-title_caps">Note</span> This field isn’t applicable.</div>
                  </div>
                </div>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">UI Contract</td>
              <td class="slds-cell-wrap">UI Contract that's mapped to the tactic template. The system shows the layout
                of the tactic according to the UI Contract that's selected in the tactic template.<div>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="tpm_task_create_a_tactic_template__note_mjx_qqb_rdc"><a name="tpm_task_create_a_tactic_template__note_mjx_qqb_rdc"><!-- --></a><span class="slds-text-title_caps">Note</span> This field isn’t applicable. To customize Trade
                        Promotion Management, configure smart UI Lightning Web Components (LWCs).</div>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Tactic Total Amount</td>
              <td class="slds-cell-wrap">Determines the progress bar that the system shows in the Fund selection grid. The
                options are:<a name="tpm_task_create_a_tactic_template__ul_wlf_3ml_tsb"><!-- --></a>
                <ul id="tpm_task_create_a_tactic_template__ul_wlf_3ml_tsb">
                  <li>Plan Spend: The progress bar shows the sum of amounts indicated on the selected funds
                    against the tactic's plan spend.</li>
                  <li>LE Spend: The progress bar shows the sum of amounts indicated on the selected funds
                    against the tactic's LE spend.</li>
                  <li>100%: You can enter the percentage value in the Amount column while selecting funds in
                    the grid. The shaded portion on the progress bar shows the sum of the percentages.</li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Copy Manual Input</td>
              <td class="slds-cell-wrap">Determines whether manual inputs of a tactic are copied when a tactic is
                duplicated.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong>Lift Types</strong>
              </td>
              <td class="slds-cell-wrap">&nbsp;</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Possible Lift Types</td>
              <td class="slds-cell-wrap">The lift type to use for lift value calculation. The options are:<a name="tpm_task_create_a_tactic_template__ul_yhh_kml_tsb"><!-- --></a>
                <ul id="tpm_task_create_a_tactic_template__ul_yhh_kml_tsb">
                  <li>Percentage: The&nbsp;Lift Type&nbsp;field of the tactic isn’t editable and considered as
                    percentage by default. </li>

                  <li>Percentage / Absolute: The&nbsp;Lift Type&nbsp;field of the tactic is editable. </li>

                </ul>
                <div>
                  <p>Salesforce recommends that these template settings match the UI contract
                    that's assigned to the tactic template: </p><a name="tpm_task_create_a_tactic_template__ul_zhh_kml_tsb"><!-- --></a>
                  <ul id="tpm_task_create_a_tactic_template__ul_zhh_kml_tsb">
                    <li>If you want to select the Possible&nbsp;Lift Type&nbsp;as&nbsp;Percentage, ensure that the
                      UI Contract contains the&nbsp;Lift&nbsp;field.</li>

                    <li>If you want to select the&nbsp;Possible Lift Type&nbsp;as&nbsp;Percentage / Absolute,
                      ensure that the UI Contract contains the&nbsp;Lift_Value&nbsp;field.</li>

                  </ul>
                </div>
                <div>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="tpm_task_create_a_tactic_template__note_d4t_qtb_rdc"><a name="tpm_task_create_a_tactic_template__note_d4t_qtb_rdc"><!-- --></a><span class="slds-text-title_caps">Note</span> UI contracts aren't supported any longer. To customize
                        Trade Promotion Management, configure smart UI Lightning Web Components
                        (LWCs).</div>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Default Lift Types</td>
              <td class="slds-cell-wrap">Default lift type of the tactic. The options are: <a name="tpm_task_create_a_tactic_template__ul_xcx_lml_tsb"><!-- --></a>
                <ul id="tpm_task_create_a_tactic_template__ul_xcx_lml_tsb">
                  <li>Percentage</li>
                  <li>Absolute</li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong>Description</strong>
              </td>
              <td class="slds-cell-wrap">&nbsp;</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <p>Description Language 1</p>
                <p>Description Language 2</p>
                <p>Description Language 3</p>
                <p>Description Language 4</p>
              </td>
              <td class="slds-cell-wrap">A description of the tactic template in the languages that you configured for the
                sales organization. The&nbsp;Description Language 1&nbsp;field is mandatory.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong>Display Settings</strong>
              </td>
              <td class="slds-cell-wrap">&nbsp;</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Display KPI Subset</td>
              <td class="slds-cell-wrap">
                <p>Subsets filters for KPIs that the system shows in the Spend Planning card of tactics.</p>
                <p>The options are:</p>
                <a name="tpm_task_create_a_tactic_template__ul_xld_rml_tsb"><!-- --></a>
                <ul id="tpm_task_create_a_tactic_template__ul_xld_rml_tsb">
                  <li>Planning</li>

                  <li>Monitoring</li>

                  <li>Finance</li>

                  <li>Retailer</li>

                  <li>Broker</li>

                  <li>VPC</li>

                  <li>SPC</li>

                  <li>Promotion Scenarios </li>

                  <li>SPC Lump sum</li>

                  <li>SPC PR</li>

                  <li>Adjustment (Adjustment KPIs in scenario planning)</li>

                  <li>Baseline Management</li>

                  <li>Mid Level Planning</li>

                  <li>PromoUI</li>

                </ul>

                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="tpm_task_create_a_tactic_template__note_xsl_cjy_jsb"><a name="tpm_task_create_a_tactic_template__note_xsl_cjy_jsb"><!-- --></a><span class="slds-text-title_caps">Note</span>
                      <a name="tpm_task_create_a_tactic_template__ul_mht_cjy_jsb"><!-- --></a>
                      <ul id="tpm_task_create_a_tactic_template__ul_mht_cjy_jsb">
                        <li>For the KPI definitions that you assigned to this KPI subset, ensure that you select
                          the&nbsp;object scope&nbsp;as&nbsp;Promotion Tactic.</li>

                        <li>Users with&nbsp;the requisite&nbsp;permissions can extend this list. However, if you add a value
                          to this picklist, ensure that the same is added to the&nbsp;KPI Subsets&nbsp;field of the user
                          settings.</li>

                      </ul>

                    </div>
                  </div>
                </div>

              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <strong class="uicontrol">Condition Settings</strong>
              </td>
              <td class="slds-cell-wrap">&nbsp;</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Enable Condition Creation</td>
              <td class="slds-cell-wrap">
                <p>Indicates whether the tactics created with this tactic template can create
                  conditions.</p>
                <p>The default value is False.</p>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Condition Product Group Level</td>
              <td class="slds-cell-wrap">Defines the product level at which the system sends conditions to external systems.
                The options are:<a name="tpm_task_create_a_tactic_template__ul_tdf_vml_tsb"><!-- --></a>
                <ul id="tpm_task_create_a_tactic_template__ul_tdf_vml_tsb">
                  <li>Category</li>
                  <li>Sub Category </li>
                  <li>Brand</li>
                  <li>Sub Brand</li>
                  <li>Product Price Group </li>
                  <li>Product</li>
                </ul>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="tpm_task_create_a_tactic_template__note_udf_vml_tsb"><a name="tpm_task_create_a_tactic_template__note_udf_vml_tsb"><!-- --></a><span class="slds-text-title_caps">Note</span> Ensure that the product group level (other than product)
                      that you selected in this field is available in the selected&nbsp;Available Product Group
                      Level&nbsp;of&nbsp;the linked promotion template.</div>
                  </div>
                </div>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Condition Source KPI</td>
              <td class="slds-cell-wrap">KPI definition that's written into the condition created for the tactic that uses
                this template. BOM&nbsp;header&nbsp;products are related to the tactics that are created using this
                template.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="tpm_task_create_a_tactic_template__note_e1w_xml_tsb"><a name="tpm_task_create_a_tactic_template__note_e1w_xml_tsb"><!-- --></a><span class="slds-text-title_caps">Note</span> <a name="tpm_task_create_a_tactic_template__ul_w1q_wbz_qsb"><!-- --></a>
                      <ul id="tpm_task_create_a_tactic_template__ul_w1q_wbz_qsb">
                        <li>If you select the&nbsp;Enable Condition Creation&nbsp;option, ensure that this field isn't
                          empty. </li>
                        <li>You can write only one KPI definition into the created condition. Ensure that the
                          selected KPI has the&nbsp;record type&nbsp;selected as Editable,&nbsp;edit mode&nbsp;selected as Total,
                          and&nbsp;object scope&nbsp;selected as Promotion Tactic.</li>
                        <li>Ensure that the&nbsp;BOM&nbsp;Scope&nbsp;of the selected KPI definition contains&nbsp;Product. If
                          the&nbsp;Condition Source KPI for&nbsp;BOM&nbsp;Header&nbsp;field is empty, then the&nbsp;BOM&nbsp;Scope of the KPI
                          definition can contain&nbsp;Header&nbsp;in addition to&nbsp;Product. </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">Condition Change Rule</td>
              <td class="slds-cell-wrap">Defines the manner in which the past conditions are treated. The options are: <a name="tpm_task_create_a_tactic_template__ul_dvv_zml_tsb"><!-- --></a>
                <ul id="tpm_task_create_a_tactic_template__ul_dvv_zml_tsb">
                  <li>Update: The past conditions get updated.</li>
                  <li>Finish: The past conditions freeze.</li>
                </ul>
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap">
                <p>Additional Condition KPI 1</p>
                <p>Additional Condition KPI 2</p>
                <p>Additional Condition KPI 3</p>
              </td>
              <td class="slds-cell-wrap">Reference to the additional KPI definitions 1/2/3 that you can use to write tactic
                product conditions created out of the tactics based on this tactic template.</td>
            </tr>
          </tbody></table>
4. Save your changes.