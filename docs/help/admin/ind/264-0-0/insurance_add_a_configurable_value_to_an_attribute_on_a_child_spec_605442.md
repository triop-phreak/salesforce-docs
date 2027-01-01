---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0649c3a79a3e3122d98fa7bc3a732792eb4962f8a7a21f13d6deec3c3773836
title: Add a Configurable Value to an Attribute on a Child Spec
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 733b7dc282f1a9168d32a347a3a48f01e004555f4a7e7d14a1668ba381bf103b
description: A configurable attribute value gives users the flexibility to enter or select a value.
products:
  - Insurance
release: "264"
---
# Add a Configurable Value to an Attribute on a Child Spec

A configurable attribute value gives users the flexibility to enter or select a value.

Before You Begin

Add the attribute to the child spec. See [Add Attributes to a Child Spec](https://help.salesforce.com/s/articleView?id=ind.insurance_add_attributes_to_a_child_spec_605346.htm&release=264.0.0&type=5 "Most child specs include at least one attribute. When you add attributes to a child spec, you also configure them with controls and values.").

1. Select the attribute and select **Is Configurable**.
2. Select a **Value Data Type**.
3. Depending on the **Value Data Type** you selected, choose an additional control (or not).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d309988e80">
                  <p style="margin-bottom:0;">Value Data Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d309988e86">
                  <p style="margin-bottom:0;">Controls</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Currency</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p><strong class="uicontrol">Dropdown</strong> lets users choose from preset
                    amounts.</p>
                  <ul>
                    <li>
                      <p>Enter a <strong class="uicontrol">Display
                          Value</strong> that your users will see and be
                        able to select. Often this value will have a
                        currency symbol before it. For example, $500.</p>
                    </li>

                    <li>
                      <p>Enter a <strong class="uicontrol">Value</strong> that Vlocity will use. This
                        usually doesn't have a currency symbol. For
                        example, 500. </p>
                    </li>

                  </ul>
                  <p style="margin-bottom:0;"><strong class="uicontrol">Single
                      Value</strong> lets users enter any amount. Enter
                    a default value or leave it blank. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Percentage</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p><strong class="uicontrol">Single
                      Value</strong> lets users enter any amount. Enter
                    a default value or leave it blank. </p>
                  <p><strong class="uicontrol">Slider</strong> lets users choose a percentage. </p>
                  <ul>
                    <li>
                      <p>Replace <strong class="uicontrol">Enter
                          Min</strong> and <strong class="uicontrol">Enter
                          Max</strong> with the minimum and maximum
                        values for the slider.</p>
                    </li>

                    <li>
                      <p>Replace <strong class="uicontrol">Start
                          Value</strong> with the value you want the
                        slider to be set to by default.</p>
                    </li>

                    <li id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_listitem-idm3306536356040898"><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_listitem-idm3306536356040898"><!-- --></a>
                      <p>Replace <strong class="uicontrol">Enter
                          Step</strong> with a number that is the
                        increment you want the equalizer to step by. </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Text</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p><strong class="uicontrol">Text</strong> lets users enter a few words.
                    <strong class="uicontrol">Text
                      Area</strong> lets users enter a longer chunk of
                    text.
                  </p>
                  <p style="margin-bottom:0;">Enter default text in the <strong class="uicontrol">Value</strong>
                    field or leave it blank.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Number</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_para-idm3308170445051122"><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_para-idm3308170445051122"><!-- --></a><strong class="uicontrol">Single
                      Value</strong> lets users enter any numeric
                    value. Enter a default value or leave it blank.</p>
                  <p><strong class="uicontrol">Slider</strong> lets users choose from a range
                    of numbers.</p><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_itemizedlist-idm3309804534061346"><!-- --></a>
                  <ul id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_itemizedlist-idm3309804534061346">
                    <li>
                      <p>Replace <strong class="uicontrol">Enter
                          Min</strong> and <strong class="uicontrol">Enter
                          Max</strong> with the minimum and maximum
                        values for the slider.</p>
                    </li>

                    <li>
                      <p>Replace <strong class="uicontrol">Start
                          Value</strong> with the value you want the
                        slider to be set to by default.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Checkbox</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p>Lets users select or deselect this
                    attribute.</p>
                  <p style="margin-bottom:0;">Select the checkbox to default it to
                    selected when end-users see it. Users will be able to
                    deselect the checkbox when they interact with the
                    spec.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Datetime</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p style="margin-bottom:0;">Lets users enter a date and time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Date</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p style="margin-bottom:0;">Lets users enter a date.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Adjustment</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p>Select a second control in the
                    right-side control field that appears.</p>
                  <p>For <strong class="uicontrol">Single
                      Value</strong>, enter a value in the <strong class="uicontrol">Value</strong>
                    field or leave it blank. </p>
                  <p id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_para-idm33011438623071570"><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_para-idm33011438623071570"><!-- --></a><strong class="uicontrol">Slider</strong> lets customers choose an
                    adjustment amount. </p><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_itemizedlist-idm33013072712081794"><!-- --></a>
                  <ul id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_itemizedlist-idm33013072712081794">
                    <li>
                      <p>Replace <strong class="uicontrol">Enter
                          Min</strong> and <strong class="uicontrol">Enter
                          Max</strong> with the minimum and maximum
                        values for the slider.</p>
                    </li>

                    <li>
                      <p>Replace <strong class="uicontrol">Start
                          Value</strong> with the value you want the
                        slider to be set to by default.</p>
                    </li>

                  </ul>
                  <p><strong class="uicontrol">Equalizer</strong> defines a numerical amount
                    above or below an initial value. </p>
                  <ul>
                    <li>
                      <p>Replace <strong class="uicontrol">Enter
                          Variant</strong> with a number one can increase
                        or decrease the initial value by. For example, an
                        underwriter can deviate from the initial value by
                        this amount. </p>
                    </li>

                    <li>
                      <p>Replace <strong class="uicontrol">Enter
                          Step</strong> with a number that is the
                        increment you want the equalizer to step by. For
                        example, this is the increment by which the
                        underwriter can change the value. </p>
                    </li>

                    <li>
                      <p>In <strong class="uicontrol">Units</strong>, select <strong class="uicontrol">Percentage</strong> or <strong class="uicontrol">Currency</strong>. </p>
                    </li>

                    <li>
                      <p>In <strong class="uicontrol">Adjustment
                          Comments</strong>, select <strong class="uicontrol">Required</strong>, <strong class="uicontrol">Optional</strong>, or <strong class="uicontrol">Not
                          Used</strong>. </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Picklist</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p><strong class="uicontrol">Radiobutton</strong> lets users choose one item
                    from a list of radio buttons. <strong class="uicontrol">Dropdown</strong> lets users choose one item
                    from a dropdown list. For either one:</p><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_itemizedlist-idm33014706801092018"><!-- --></a>
                  <ul id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_itemizedlist-idm33014706801092018">
                    <li>
                      <p>Enter a <strong class="uicontrol">Display
                          Value</strong> that your users will see and be
                        able to select. Often this value will have a
                        currency symbol before it. For example, $500.</p>
                    </li>

                    <li>
                      <p>Enter a <strong class="uicontrol">Value</strong> that Vlocity will use. This
                        usually doesn't have a currency symbol. For
                        example, 500. </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Multi Picklist</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p><strong class="uicontrol">Checkbox</strong> lets users choose multiple
                    items from a list of checkboxes. <strong class="uicontrol">Dropdown</strong> lets users choose multiple
                    items from a dropdown list. For either one:</p><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_itemizedlist-idm33016340890102242"><!-- --></a>
                  <ul id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_itemizedlist-idm33016340890102242">
                    <li>
                      <p>Enter a <strong class="uicontrol">Display
                          Value</strong> that your users will see and be
                        able to select. Often this value will have a
                        currency symbol before it. For example, $500.</p>
                    </li>

                    <li>
                      <p>Enter a <strong class="uicontrol">Value</strong> that Vlocity will use. This
                        usually doesn't have a currency symbol. For
                        example, 500. </p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Value Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e80 ">
                  <p style="margin-bottom:0;">Multivalue Picklist</p>
                </td>

                <td data-label="Controls" class="slds-cell-wrap" style="vertical-align:top;" headers="d309988e86 ">
                  <p id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_para-idm33017974979112466"><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_para-idm33017974979112466"><!-- --></a>Lets you input two or more attribute
                    values for one attribute, split by a divider character
                    (such as / or #). You can enter multiple values for
                    users to choose from. </p>
                  <p id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_para-idm33019609068122690"><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_para-idm33019609068122690"><!-- --></a>In <strong class="uicontrol">Value
                      Decoder</strong>, enter the meaning of each
                    attribute value and the divider character. For example,
                    the Value Decoder for an auto liability attribute can be
                    <kbd>perPerson/totalLimit/perAccident</kbd>.
                  </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_note-idm33021243157132914"><a name="insurance_add_a_configurable_value_to_an_attribute_on_a_child_spec_605442__uuid-4f472a14-e25d-1c72-e259-8d9b3b835d37_note-idm33021243157132914"><!-- --></a><span class="slds-text-title_caps">Note</span>
                        <p>We recommend you don't use spaces
                          in the Value Decoder.</p>
                        <p>If you use spaces in the Value
                          Decoder, you'll need to add <code>var:"</code> to
                          wrap them if you use them in rules.</p>
                      </div>
                    </div>
                  </div>
                  <p>As a best practice, enter a <strong class="uicontrol">Display
                      Value</strong> that mirrors the format of the
                    Value Decoder and uses the same divider character. For
                    example, if your Value Decoder is <kbd>perPerson/totalLimit/perAccident</kbd>, one
                    Display Value can be <kbd>$100K/$300K/$50K</kbd>. </p>
                  <p style="margin-bottom:0;">For <strong class="uicontrol">Value</strong>, enter a value that Vlocity will use
                    as data. This value must follow the same format as the
                    Value Decoder. For example, if your Value Decoder is
                    <kbd>perPerson/totalLimit/perAccident</kbd>, one
                    value can be <kbd>100000/300000/50000</kbd>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>