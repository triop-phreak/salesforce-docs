---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 524421f38345596455b7b052754d3ed0682a895a36d40089750711ff931a2144
title: Connect Custodial Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_connect_custodial_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_connect_custodial_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fde2d93694e62ca0bdff66e3c003ea0da2d7fb54bf72aa65dfdad70a00d3107f
description: Unify client custodial account data with your Financial Services client records for a complete view of client wealth without using the BridgeFT connector.
products:
  - Financial Services
release: "264"
---
# Connect Custodial Data

Unify client custodial account data with your Financial Services client records for a complete view of client wealth without using the BridgeFT connector.

To give your wealth advisors a unified view of a client’s custodial data in Financial Services Cloud, connect your client’s custodial and portfolio performance data with Data 360. Ingest client data into Data 360 to populate the DMOs that power the flows that show financial performance data to your wealth advisors.

If you’re not using the BridgeFT connector, connect your client’s custodial and portfolio performance data to Data 360 and then map it to DMOs. The Financial Portfolio components use flows that reference these DMOs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Financial Portfolio Component Resources">
        <caption>Financial Portfolio Component Resources</caption>
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84227e62">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84227e65">Flow</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84227e68">DMO</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84227e71">Required Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e62 ">Recent AUM Trend</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Get Recent Asset Under
              Management Trend Summary</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e68 ">FinclAcctAssetUnd MgmtSnpsh</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">AsOfDate</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">AssetUnderManage mentAmount</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e62 ">Liquidity Monitor</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Calculate Cash Balances</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e68 ">FinancialAccountBalance</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialBalanceType</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">Amount</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d84227e62 ">Account Performance Summary</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Get Financial Account
              Performance Summary</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d84227e68 ">FinancialAccount PerformanceSnapshot</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">AsOfDate</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">MonthToDateReturn NetAmt</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">MonthToDateCurrent BalAmt</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">QuarterToDateReturn NetAmt</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">QuarterToDateCurrent BalAmt</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">YearToDateReturn NetAmt</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">YearToDateCurrent BalanceAmt</td>

          </tr>
          <tr class="">
            <td data-label="DMO" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d84227e68 ">FinancialAccount</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">ID</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e62 ">Top Positions</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Get Top Positions</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e68 ">FinancialHoldingSummary</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialSecurity SymbolCode</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">AbsoluteMarket ValueAmt</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d84227e62 ">Portfolio Drift</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Proportional Portfolio
              Drift</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e68 ">FinancialAssetPortfolio TargetAllocation</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">ReferenceTargetId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialHoldingClass</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">TargetPercent</td>

          </tr>
          <tr class="">
            <td data-label="DMO" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d84227e68 ">FinancialHoldingSummary</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialSecurityId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">ReportedDate</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">AbsoluteMarketValueAmt</td>

          </tr>
          <tr class="">
            <td data-label="DMO" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d84227e68 ">FinancialSecurity</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">ID</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialSecurityClass</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d84227e62 ">Tax Efficiency</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Calculate Capital Gains and
              Losses</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d84227e68 ">FinancialHolding ClosedPosition</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">CloseDate</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialSecurity SymbolCode</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">SoldQuantityCount</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">AbsoluteClosed ValueAmount</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">ShortTermAmount</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">LongTermAmount</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d84227e62 ">Hierarchical Positions</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Get Hierarchical
              Positions</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d84227e68 ">FinancialHolding</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialSecurity SymbolCode</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">HoldingCount</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">MarketValueAmount</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">MarketValueAmount</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">OrderDateTime</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e62 ">Withdrawals and Deposits</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Get Withdrawals and Deposits
              Details</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d84227e68 ">FinancialAccount Transaction</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">TransactionDate</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">TransactionAmount</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d84227e62 ">Transaction Ledger</td>

            <td data-label="Flow" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d84227e65 ">Financial Portfolio: Get Financial Account
              Transactions</td>

            <td data-label="DMO" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d84227e68 ">FinancialAccount Transaction</td>

            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccountId</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">TransactionDate</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">FinancialAccount TransactionType</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">Description</td>

          </tr>
          <tr class="">
            <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d84227e71 ">TransactionAmount</td>

          </tr>
        </tbody>
      </table>

1. Connect your client’s custodial and portfolio performance data to Data 360 by using a supported data ingestion method. Data 360 creates DLOs when it ingests the data.
    1. Use the CRM connector to sync customer data between your Salesforce environment and third-party applications or external databases.
        
        See: [Connect and Sync Your Data to CRM Analytics](https://help.salesforce.com).
    2. Push data from an external system into Data 360 with Salesforce Ingestion APIs.
        
        Use the Ingestion API Connector to connect with Ingestion API. See [Ingestion API](https://help.salesforce.com).
    3. Use a middleware integration layer, such as MuleSoft, to transform and route custodial data from your source systems to Data 360 via the Salesforce Ingestion API. The Ingestion API supports both streaming and bulk data loads.
    4. Connect directly to a third-party financial data provider to ingest market and portfolio performance data into Data 360.
        
        Use data streams to connect your data source to Data 360. When you deploy a data stream, Salesforce stores the ingested data in a data lake object (DLO). See: [Data Streams](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US).
2. Map the DLOs to the DMOs by using the Financial Portfolio Resources table. See: [Map Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&language=en_US).