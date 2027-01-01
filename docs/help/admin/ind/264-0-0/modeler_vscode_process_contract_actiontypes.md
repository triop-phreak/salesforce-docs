---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39236ed9fd86527b4e60e7c8998c30115b880418202433a888ad5f20947e99d3
title: Action Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_process_contract_actiontypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_actiontypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cc6a6ce6a3889be345c84c3351bc743b7cd27de7a84faee2423bcbf066c2a17
description: List of action types of an action element and their purpose.
products:
  - Consumer Goods
release: "264"
---
# Action Types

List of action types of an action element and their purpose.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.814814814814813%">
          <col style="width:28.59259259259259%">
          <col style="width:56.592592592592595%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34573e40">S.No.</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34573e43">Action Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34573e46">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">1.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">LOAD</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Loads data into a given instance of a business or list
                object.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;!-- Loads “Visit” business object with all visit details--&gt;
&lt;Action name="LoadVisitBO" actionType="LOAD" type="BoVisit"&gt;
    &lt;Parameters&gt;
        &lt;Input name="pKey" value="ProcessContext::VisitPKey" /&gt;
    &lt;/Parameters&gt;
    &lt;Return name="ProcessContext::VisitBO" /&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">2.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">SAVE</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Saves a given instance or list of a declared object within the
                process.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;!-- Save the BO contact partner --&gt;
&lt;Action name="SaveContactPartner" actionType="SAVE"&gt;
    &lt;Parameters&gt;
        &lt;Object value="ProcessContext::ContactPartner" /&gt;
    &lt;/Parameters&gt;
    &lt;TransitionTo action="ReloadContactPartner" /&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">3.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">CREATE</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Creates an instance of a given business object. The Action
                returns a reference to the created business object instance stored
                in the Process or Application
                Context.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;!-- Creates the BO "createImageHelper" --&gt;
&lt;Action name="createImageHelper" actionType="CREATE" type="BoImageHelper"&gt;
    &lt;Return name="ProcessContext::imageHelper" /&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">4.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">VIEW</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Renders a given UI. The VIEW action also declares event handling
                for the defined user interface and ExitHandlers used for
                validations.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;!-- Show Visit Info --&gt;
&lt;Action actionType="View" name="showVisitInfo"&gt;
    &lt;UIDescription&gt;Visit::InfoUI&lt;/UIDescription&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">5.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">LOGIC</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Calls a given business logic function from the API or a method
                defined within the
                process.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;!-- Load and show not started tasks for a visit --&gt;
&lt;Action actionType="LOGIC" name="LoadNotStartedTasks" call="ProcessContext::VisitBo.loadTasksBasedOnStatus"&gt;
    &lt;Parameters&gt;
        &lt;Input name="Status" type="Literal" value="NotStarted" /&gt;
        &lt;Input name="Items" value="ProcessContext::VisitBo.loAssessmentTasks" /&gt;
    &lt;/Parameters&gt;
    &lt;Return name="ProcessContext::NotStartedTasks" /&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">6.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">PROCESS</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Starts a new process (subprocess) from the current process. The
                actionType Process can return one or more values. The name of the
                return value is a reference to a variable in the process
                context.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;!-- Capture an image in the KPI --&gt;
&lt;Action name="AddImage" actionType="PROCESS" process="Visit::CapturePictureProcess"&gt;
    &lt;Parameters&gt;
        &lt;Input name="parentId" value="Event.pKey" /&gt;
    &lt;/Parameters&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">7.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">NAVIGATION</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Used for transitions in the execution flow. The attribute
                “defaultLabel” is required for this
                action.</p>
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
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">8.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">DECISION</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Evaluates and takes action based on the input
                parameter.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;Action name="DataAvailability_Decision" actionType="DECISION"
    parameter="ProcessContext::isOrderDataAvailable"&gt;
    &lt;Case value="1" action="StartNavigation" /&gt;
    &lt;Case value="2" action="Message_OrderDataNotOnDevice" /&gt;
    &lt;CaseElse action="LoadOrderOnDemandData" /&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">9.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">CONFIRM</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Enables the user to decide if the pending changes are kept or
                discarded.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;!-- Complete Visit? --&gt;
&lt;Action name="ConfirmEndVisit" actionType="CONFIRM" confirmType="YesNo"&gt;
    &lt;Message messageId="ConfirmEndVisitMessage" /&gt;
    &lt;Cases&gt;
        &lt;Case value="Yes" action="CompleteVisit" /&gt;
        &lt;Case value="No" action="endWithoutRefresh" /&gt;
    &lt;/Cases&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">10.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">VALIDATION</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Validates a business object by using a validation business logic
                function.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;!-- Validation Opening Hour after clicking Done Button --&gt;
&lt;Action name="ValidateOpeningHours" actionType="VALIDATION"&gt;
    &lt;Validations&gt;
        &lt;Validation name="ProcessContext::CustomerDetail.validateCustomerOpeningTime" /&gt;
    &lt;/Validations&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">11.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">MASTER_DETAIL_HANDLER</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Manages the correlation between a MasterList (List Object) and a
                DetailObject (Business
                Object).</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">Manages the correlation between a MasterList (List Object) and a DetailObject (Business Object).

&lt;Action name="CustomerListMasterDetail" actionType="MASTER_DETAIL_HANDLER"&gt;
&lt;MasterList name="ProcessContext::CustomerList"&gt; &lt;!--RELOAD|UPDATE|NONE--&gt;
&lt;ItemUnselected type="RELOAD" /&gt;
&lt;/MasterList&gt;
&lt;DetailObject name="ProcessContext::CustomerDetail" objectClass="BoCustomer"&gt; &lt;!--type="DIRTY|ALWAYS|NEVER"
confirmation="TRUE|FALSE" validate="TRUE|FALSE" --&gt;
&lt;Save type="DIRTY" confirmation="FALSE" validate="FALSE" /&gt;
&lt;Delete confirmation="true" messageId=".ConfirmDeletionID" nextCurrent="Next" /&gt;
&lt;Create autoSave="true"&gt;
&lt;WizardProcess name="Customer::CallCustomerReviewProcess" submitParameter="customerPKey"&gt;
&lt;Parameters&gt;
&lt;Input name="CustomerPKey" value="ProcessContext::CustomerPKey" /&gt;
&lt;/Parameters&gt;
&lt;ReturnValues&gt;
&lt;Return name="SaveFlag" value="ProcessContext::saveFlag" /&gt;
&lt;/ReturnValues&gt;
&lt;/WizardProcess&gt;
&lt;/Create&gt;
&lt;/DetailObject&gt;
&lt;TransitionTo action="TabDecision" /&gt;
&lt;/Action&gt;

</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">12.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">END</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Exits the current
                process.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;Action name="LeaveCapturePicture" actionType="END"&gt;
    &lt;ReturnValues&gt;
        &lt;Return name="success" value="1" type="Literal" /&gt;
        &lt;Return name="parentId" value="ProcessContext::parentId" /&gt;
    &lt;/ReturnValues&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">13.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">SCAN</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Captures a scan
                event.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;Action name="BarCode" actionType="SCAN"&gt;
    &lt;TransitionTo action="FindProduct" /&gt;
    &lt;Return name="ProcessContext::EAN" /&gt;
&lt;/Action&gt;
See <a href="https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_process_contract_barcode_scanning.htm&amp;release=264.0.0&amp;type=5" title="Supported standard codes, compressed UPC codes, and compressed EANs for barcode scanning in the application.">Barcode</a> Scanning for more information. </code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="S.No." class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e40 ">14.</td>

            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e43 ">PRINTV2</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d34573e46 ">
              <p>Captures a print
                event.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-markup">&lt;Action name="PrintPreview_Standard" actionType="PRINTV2" printId="ProcessContext::PrintId"
    locale="ApplicationContext::user.languageSpoken"
    showShareButton="ProcessContext::showShareButton"
    watermark="ProcessContext::watermark"&gt;
    &lt;Parameters&gt;
        &lt;Input name="header" value="ProcessContext::PrintPreviewHeader" /&gt;
        &lt;Input name="data" value="ProcessContext::PrintPreviewData" /&gt;
    &lt;/Parameters&gt;
    &lt;TransitionTo action="ShowView" /&gt;
&lt;/Action&gt;
</code></pre>
            </td>

          </tr>
        </tbody>
      </table>