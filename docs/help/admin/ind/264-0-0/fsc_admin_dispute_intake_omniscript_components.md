---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ac786690f0a8e800257c32078fd5e56596cd9f16883d24fedaad868a28db6ce
title: Dispute Intake OmniScript Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_dispute_intake_omniscript_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_dispute_intake_omniscript_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91a6f1f05c7dee860c6072e2316f77f3c1c1c65aadeb66729d76942f7cd09743
description: You can customize the dispute intake OmniScript to suit your business needs.
products:
  - Financial Services
release: "264"
---
# Dispute Intake OmniScript Components

You can customize the dispute intake OmniScript to suit your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.17098261794963%">
          <col style="width:21.745299751684996%">
          <col style="width:33.91273501241576%">
          <col style="width:22.17098261794963%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178717e73">Component Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178717e76">Component Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178717e79">What It Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178717e82">What It Calls</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetAccountContext</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Retrieves the user’s Account Id from Salesforce when the user logs in to a
              self-service portal and launches the Transaction Dispute Management service process.
              It also retrieves the portal’s URL extension and stores it in the CommunityBasePath
              variable.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">SelfService_SetAccountContext integration procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">FSC_TransactionDisputeManagementFetchFinancialAccounts</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Retrieves Financial Accounts associated with a Person Account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSC_GetFeeReversalFinancialAccounts integration procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">FSC_TransactionDisputeManagementGetCustomerInformation</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Omnistudio Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Retrieves the Person Account details.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementGetCustomerInfo Data Mapper</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SelectFinancialAccount</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays a selectable list of accounts.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementShowCustomerInformation and
              FSCTransactionDisputeManagementShowFinancialAccounts flex cards</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">CheckIfFinancialAccountSelected</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the value if the financial account has been selected in the
              SelectFinancialAccount step.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">Fetch Org Has Pref</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Checks if the Standard Financial Account setting is enabled and retrieves the
              Source System ID of the selected financial account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSC_TransactionProperties integration procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetFinancialAccountSelectionError</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays an error message if no financial account is selected.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetSelectedFinancialAccount</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Assembles information about the selected financial account.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SelectTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays a selectable list of transactions.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementShowCustomerInformation and
              FSCTransactionDisputeManagementShowTransactions flex cards</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">CheckIfTransactionSelected</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the value if at least one transaction was selected in the
              SelectTransaction step</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetTransactionSelectionError</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays an error message if no transaction is selected.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">Merge Manual and Core Banking Transactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Merges manually added and selected transactions into a single list.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetDisputedTransactionsBeforeEnrichment</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets up Transaction Dispute Management for dispute intake with or without
              transaction enrichment enabled.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">FSCTransactionDisputeManagement_TransactionsEnrichment</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Calls the expression set and decision matrix to append the enrichment provider
              information to the transactions.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagement_AppendEnrichment integration procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SegregateTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Groups transactions by provider name and stores them in separate lists.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper Remote Class and
              segregateTransactions Remote Method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetTransactionCountForProviders</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the transaction count variables for each provider.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>

          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetTransactionsCountForProviders</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the count for the total number of transactions going to each enrichment
              provider.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">CallConsumerClarityEnrichmentAPI</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Calls the Ethoca Consumer Clarity™ enrichment API to populate merchant details
              for the Mastercard transactions.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagement_ThirdPartyEthocaEnrichment integration
              procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">CallVisaEnrichmentApi</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration Procedure Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Calls the Visa Enrichment API to populate merchant details for Visa
              transactions.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagement_ThirdPartyVisaEnrichment Integration
              procedure</td>

          </tr>

          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetSelectedTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Assembles information about the selected transactions.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class, setTransactions method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">FSC_TransactionDisputeManagementGetCardTransactionCodes</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration Procedure Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Retrieves the unique code that identifies the type of transaction.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementGetCardTrxnCodes Data Mapper</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">ContainsCardTransactionsAction</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Returns True if one of the selected transactions is a card-type transaction,
              otherwise returns False.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class, containsCardTransactions
              method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">Review Transactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays the details of the selected transactions for user review.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementShowCustomerInformtion,
              FSCTransactionDisputeManagementShowEnrichedTransactionsList,
              FSCTransactionDisputeManagementShowTransactionRecognizedText Lightning Web
              Components</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">Set Resolved Transactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the transactions that were marked recognized in the
              ReviewTransactionsinformation screen.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">UpdateDisputedTransactionsAfterEnrichment</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Updates the list of disputed transactions after enrichment provider data is
              added.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class,
              updateDisputedTransactionsAfterEnrichment method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">ValidateDisputedTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Checks the disputed amounts in each transaction for errors.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class, validateDisputedTransactions
              method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">DisputedAmountError</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Shows an error message if the disputed amount entered is greater than the
              transaction amount or the disputed amount is a negative number.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">RunCaseDeflectionRules</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration procedure action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Runs deflection rules for each unrecognized transaction and updates
              transactions with outcome.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSC_DisputeManagementCaseDeflection integration procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">FilterTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Returns HasValidTransactions, HasInvalidTransactions, and
              HasClearForWriteOffTransaction boolean values based on deflection outcomes. It also
              returns three lists of transactions based on deflection outcomes.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class,filterTransactions
              method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">AddReasonCodeToTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Adds the selected reason code and subcode to the transactions.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper Remote Class and
              addReasonCodeToDisputedTransactions Remote Method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">EnterDisputeDetails</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays the selected account and transactions, checks if the disputed amount
              entered is valid, and prompts the user to select a dispute reason.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementShowCustomerInformation,
              FSCTransactionDisputeManagementShowDeflectionScopeMessage,
              FSCTransactionDisputeManagementShowAutoWriteOffScopeMessage,
              FSCTransactionDisputeManagementShowInvalidTransactionsScopeMessage,
              FSCTransactionDisputeManagementAutoWriteOffAndInvalidScopeMessage flex cards</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">ValidateReasonAndSubReasonCodes</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Validates that reason codes and subcodes exist for all disputed transactions
              and enriches the list with reason code and reason subcode details.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper Remote Class and
              validateReasonAndSubReasonCodesFilledForAllTransaction Remote Method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">ValidateReasonAndSubReasonCodesFilled</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set Errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets a variable to indicate if a reason code or subcode is missing.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">FSC_TxnDisputeMgmtGetAssessmentGroupingConfigAndDisputeItemStatus</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Integration Procedure Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets variables to mark the dispute status as resolved for applicable
              transactions.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTxnDisputeManagement_AssessmentGroupingAndDisputeItemStatus integration
              procedure</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">Group Transactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Groups transactions that share the same reason code and subcode to present a
              single assessment questionnaire.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper Remote Method and groupTransactions
              Remote Method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">ConvertUploadedDocs</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Converts the uploaded documents in a format needed to be displayed in the
              Review Summary step.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class, convertUploadedDocuments
              method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetDisputedTransactions</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the disputed amount for the transactions.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class, validateDisputedTransactions
              method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">FillDisputeAssessment</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays the dispute assessment questionnaire for the transaction
              groups.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementShowCustomerInformation and
              FSCTransactionDisputeManagementShowGroupTransactionList Flex Cards</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">ValidateAssessmentFilled</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Validates that an assessment is completed for every transaction group.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper Remote Class and
              validateAssessmentFilled Remote Method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">AssessmentFilledError</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set Errors</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">
              <p style="margin-bottom:0;">Sets a variable to indicate if an assessment is incomplete.</p>
            </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">TransactionAssessmentMapping</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote Action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Maps assessment details, such as the assessment ID, to each transaction
              group.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper Remote Class and
              transactionAssessmentMapping Remote Method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">FSC_TransactionDisputeManagementGetDisputeType</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Data Mapper extract action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Retrieves Dispute Type of the transaction based on the Dispute Subtype.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementGetDisputeType Data Mapper</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetAssessmentDetails</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set Values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the GroupAssessment variable with the assessment details.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>

          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">ReviewSummary</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays the transactions to be disputed, lists the dispute reason and dispute
              details, and presents a Submit button for the user to confirm the dispute request. </td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementShowCustomerInformation,
              FSCTransactionDisputeManagementShowSelectedTransactions flex cards</td>

          </tr>

          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">CallConnectApiFromApex</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Creates a case for the transaction dispute request.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class, raiseDispute method</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetConnectApiResponse</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets values based on the case.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">DeleteAssessment</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Remote action</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Conditional step for deleting the assessment if the connect API fails.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">disputemanagement.DisputeManagementHelper class, deleteAssessmentResponses
              method </td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetCaseUrl</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the case URL for the submitted disputed request.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">ViewConfirmation</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays dispute request status and presents a case URL for the user if the
              dispute request was submitted.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">ComplaintSuccessIcon and ComplaintFailureIcon Flex Cards</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">SetDisputeClosed</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Set values</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Sets the value of DisputeClosed to true if all the disputed transactions are
              recognized, or cleared for automatic write-off, or invalid.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Component Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e73 ">CaseCloseConfirmation</td>

            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e76 ">Step</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e79 ">Displays a confirmation message indicating that the dispute request is closed
              because all the disputed transactions were recognized, or cleared for automatic
              write-off, or invalid.</td>

            <td data-label="What It Calls" class="slds-cell-wrap" style="vertical-align:top;" headers="d178717e82 ">FSCTransactionDisputeManagementShowCustomerInformation and
              ComplaintSuccessIcon</td>

          </tr>
        </tbody>
      </table>