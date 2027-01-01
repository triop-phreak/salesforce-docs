---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d35bca96f94042864894c2f9c20a456bbfd97b4bb3f7c6cf06ac64f20e6360
title: Action Sub Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_action_subelements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_action_subelements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26e4376e55dd0fb0b4b35e621c2c0774bc1aa6e381f2bb5bf6633baa2027fe8d
description: Action Sub-elements are available for use with the <Action> element.
products:
  - Consumer Goods
release: "264"
---
# Action Sub Elements

Action Sub-elements are available for use with the `<Action>` element.

The table lists all sub elements of an Action element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:13.88888888888889%">
          <col style="width:22.222222222222225%">
          <col style="width:63.88888888888889%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30173e46">Sub Element</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30173e49">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30173e52">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sub Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e46 ">Parameters</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e49 ">Pass parameters for an action by using the Parameters element.
              Applicable for action types such as LOGIC, LOAD, PROCESS, PRINT, and
              CREATE.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e52 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;Parameters&gt;
    &lt;Input name="bpaMetaName" value="ProcessContext::BpaMetaName" /&gt;
    &lt;Input name="bpaMetaPKey" value="ProcessContext::BpaMetaPKey" /&gt;
    &lt;Input name="myValue" type="Literal" value="42" /&gt;
&lt;/Parameters&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sub Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e46 ">Processes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e49 ">A special type of Parameter element that contains navigation
              information to other PROCESSES. Applicable only for the NAVIGATION
              action type.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e52 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;Action actionType="NAVIGATION" name="StartSalesNavigation"&gt;
    &lt;Parameters name="ProcessContext::NavigationName"&gt;
        &lt;Processes selectedId="Questionnaire"&gt;
            &lt;Process id="Questionnaire" image="CheckListGrey24" label="questionnaire"
                defaultLabel="Questionnaire"
                action="StartQuestionProcess" /&gt;
            &lt;Process id="Notes" image="NoteGrey24" label="notes" defaultLabel="Notes"
                action="StartNotesProcess" /&gt;
        &lt;/Processes&gt;
    &lt;/Parameters&gt;
    &lt;TransitionTo action="StartQuestionProcess" /&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sub Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e46 ">Return</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e49 ">Describes the information returned to a certain action.
              Applicable for action types such as LOGIC, LOAD, CREATE, and
              PROCESS.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e52 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;Return name="ProcessContext::MainAddress" /&gt;</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sub Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e46 ">ReturnValues</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e49 ">Describes the data returned by an action. Applicable for the
              PROCESS and END action types.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e52 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;ReturnValues&gt;
    &lt;Return name="ProcessContext::PosName" value="posName" /&gt;
    &lt;Return name="ProcessContext::PosMetaPKey" value="posMetaPKey" /&gt;
    &lt;Return name="ProcessContext::PosGeometryPKey" value="posGeometryPKey" /&gt;
    &lt;Return name="ProcessContext::CreateNew_ButtonPressed" value="buttonPressed" /&gt;
    &lt;Return name="ProcessContext::buttonPressed" type="Literal" value="create" /&gt;
&lt;/ReturnValues&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sub Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e46 ">TransitionTo</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e49 ">Specifies a followup to another action. Applicable with the
              LOGIC, LOAD, CREATE, SAVE, PROCESS, VALIDATION, and
              MASTER_DETAIL_HANDLER action types. </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e52 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;TransitionTo action="StartQuestionProcess" /&gt;</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sub Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e46 ">Case</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e49 ">Evaluates a parameter and takes actions based on its
              value.</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e52 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;Case value="Products" action="LoadProducts" /&gt;
&lt;Case value="Attachments" action="LoadAttachments" /&gt;
&lt;CaseEmpty action="GetInfoTab" /&gt;
&lt;CaseElse action="GetInfoTab" /&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sub Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e46 ">ParameterizedInputs</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e49 ">Defines options for the Print action. Creates a list of
              parameter-value pairs that are used for multiple printouts with the
              same base parameter set. One parameter acts as the controller
              defined by using the parameterType attribute. The dependent
              parameter is linked to the controlling parameter defined by using
              the dependentType attribute. </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30173e52 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;ParameterizedInputs name="iNumberOfCopies" dependentName="textItems.documentStatus"&gt;
    &lt;ParameterizedInput parameterValue="ProcessContext::BoOrderPrintTextItems.numberOfCopies" parameterType="Binding"
        dependentValue="Reprint" dependentType="Label" /&gt;
&lt;/ParameterizedInputs&gt;
</code></pre>
            </td>

          </tr>
        </tbody>
      </table>