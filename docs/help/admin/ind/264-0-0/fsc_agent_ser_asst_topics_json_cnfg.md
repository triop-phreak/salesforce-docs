---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b261ca7f43745c55b6644b7729eebfa08801861ac39047a0ce915a3798f95895
title: Sample JSON Configuration for Banking Service Assistance Topics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topics_json_cnfg.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topics_json_cnfg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e0706199244846ff38f0c96fbe5108f0abb2b2d6452b8f25372ec1515af6042
description: Here’re the prebuilt JSON configurations for different subagents in Topic_Config Integration Procedure. The JSON configurations for specific service process subagents are identical across Banking Service Customer Assistance and Banking Service Employee Assistance.
products:
  - Financial Services
release: "264"
---
# Sample JSON Configuration for Banking Service Assistance Topics

Here’re the prebuilt JSON configurations for different subagents in Topic\_Config Integration Procedure. The JSON configurations for specific service process subagents are identical across Banking Service Customer Assistance and Banking Service Employee Assistance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333021e72">Topic Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333021e75">Core config</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d333021e78">Package config</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Financial Account Statement</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Owner"],
    "isHeldAway": ["false"],
       "Types": [
      "Savings",
      "Checkings",
      "Automotive Loan",
      "Loan"
    ]
  },
  "FinancialAccountAddressConfig": {
    "AddressTypes": ["Statement Address"],
    "Roles": ["Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"],
        "Types": [
      "Savings Account",
      "Checking Account",
      "Auto Loan",
      "Loan Account",
      "Mortgage"
    ]
  },
  "FinancialAccountAddressConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Report Credit or Debit Card</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Owner"],
    "CardTypes": ["Credit Card", "Debit Card"],
    "CardStatus": ["Active"]
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "CardTypes": ["Credit Card", "Debit Card"],
    "IsCardActive": [true]
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Financial Account Transactions</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Owner"],
    "isHeldAway": ["false"]
        },
"FinancialAccountTransactionsConfig": {
    "transactionType": []
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"]
         },
  "FinancialAccountTransactionsConfig": {
    "transactionType": []
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Financial Account Balances</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Owner"],
    "isHeldAway": ["false"]
     },
"FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": []
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],

    "isHeldAway": ["false"]
     },
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": []
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Loan Payoff Statement</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Owner"],
    "isHeldAway": ["false"],
    "Status": [],
    "Types": [
      "Automotive Loan",
      "Loan"
    ]

  },
"FinancialAccountAddressConfig": {
    "AddressTypes": ["Statement Address"],
    "Roles": ["Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
     "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"],
    "Status": [],
     "Types": [
      "Auto Loan",
      "Loan Account",
      "Mortgage"
    ]
  },
 "FinancialAccountAddressConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Checkbook Payment Cancellation</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Owner"],
    "isHeldAway": ["false"],
        "Types": [
      "Savings",
      "Checkings"
    ]
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
     "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"],
        "Types": [
      "Savings Account",
      "Checking Account"
      ]
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Checkbook Order</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Roles": ["Owner"],
    "isHeldAway": ["false"],
    "Status": [],
    "Types": [
      "Savings",
      "Checkings"
    ]
  },
"FinancialAccountAddressConfig": {
    "AddressTypes": ["Statement Address"],
    "Roles": ["Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
     "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"],
        "Types": [
      "Savings Account",
      "Checking Account"
      ]
  }
,
 "FinancialAccountAddressConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Travel Notification</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Owner"],
    "CardTypes": ["Credit Card", "Debit Card"],
    "CardStatus": ["Active"]
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "CardTypes": ["Credit Card", "Debit Card"],
    "IsCardActive": [true]
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Card Settings Management</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Owner"],
    "CardTypes": ["Credit Card", "Debit Card"],
    "CardStatus": ["Active"]
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "CardTypes": ["Credit Card", "Debit Card"],
    "IsCardActive": [true]
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Address Update</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountAddressConfig": {
    "AddressTypes": ["Statement Address"],
    "Roles": ["Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountAddressConfig": {
    "Roles": [
      "Primary Owner",
      "Joint Owner"
    ],
    "IncludeAllAddress": true
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Card Lock Management</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Owner"],
    "CardTypes": ["Credit Card", "Debit Card"],
    "CardStatus": ["Active"]
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "CardTypes": ["Credit Card", "Debit Card"],
    "IsCardActive": [true]
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Billing Cycle Management</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Owner"],
    "CardTypes": ["Credit Card", "Debit Card", "ATM Card"],
    "CardStatus": ["Active"]
  }
}
</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "CardsConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "CardTypes": ["Credit Card", "Debit Card", "ATM Card"],
    "IsCardActive": [true]
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Funds Transfer to Own Account - Own Account Transfer Source</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Status": ["Active"],
    "Types": ["Savings", "Checking"],
    "Roles": ["Owner"],
    "isHeldAway": ["false", "true"]
  },
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": ["CurrentPostedBalance"]
  }
}
</code></pre>
            <p style="margin-bottom:0;">The prebuilt IP configuration in the Core Config retrieves real-time
              account information from your external core banking system. To retrieve account
              information from Salesforce instead, modify the
              <kbd>financialAccountBalanceTypes</kbd> value in the
              FinancialAccountBalancesConfig from "CurrentPostedBalance" to "Current Posted
              Balance" (with spaces).
            </p>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Status": ["Open", "Active"],
    "Types": ["Savings Account", "Checking Account"],
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false", "true"]
  },
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": ["CurrentPostedBalance"]
  }
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Funds Transfer to Own Account - Own Account Transfer Target</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Status": ["Active"],
    "Types": ["Savings", "Checking"],
    "Roles": ["Owner"],
    "isHeldAway": ["false", "true"]
  }
}</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Status": ["Open", "Active"],
    "Types": ["Savings Account", "Checking Account"],
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false", "true"]
  }
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Funds Transfer to Own Account - Loan Payment Source </td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Status": ["Active"],
    "Types": ["Savings", "Checking"],
    "Roles": ["Owner"],
    "isHeldAway": ["false", "true"]
  },
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": ["CurrentPostedBalance"]
  }
}</code></pre>
            <p style="margin-bottom:0;">The prebuilt IP configuration in the Core Config retrieves real-time
              account information from your external core banking system. To retrieve account
              information from Salesforce instead, modify the
              <kbd>financialAccountBalanceTypes</kbd> value in the
              FinancialAccountBalancesConfig from "CurrentPostedBalance" to "Current Posted
              Balance" (with spaces).
            </p>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Status": ["Open", "Active"],
    "Types": ["Savings Account", "Checking Account"],
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false", "true"]
  },
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": ["CurrentPostedBalance"]
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Funds Transfer to Own Account - Loan Payment Target</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": [
      "TotalBalance",
      "BalanceLastStatement",
      "MinimumPayment"
    ]
  },
  "FinancialAccountConfig": {
    "Status": ["Active"],
    "Types": [
      "Mortgage",
      "Automotive Loan",
      "Automotive Lease",
      "Loan",
      "Home Equity Line of Credit"
    ],
    "Roles": ["Owner"],
    "isHeldAway": ["false"]
  }
}</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": [
      "Balance",
      "BalanceLastStatement",
      "MinimumPayment"
    ]
  },
  "FinancialAccountConfig": {
    "Status": ["Open", "Active"],
    "Types": [
      "Mortgage",
      "Auto Loan",
      "Loan Account",
      "Home Equity Line of Credit"
    ],
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"]
  }
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Funds Transfer to Own Account - Credit Card Payment Source</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Status": ["Active"],
    "Types": ["Savings", "Checking"],
    "Roles": ["Owner"],
    "isHeldAway": ["false", "true"]
  },
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": ["CurrentPostedBalance"]
  }
}</code></pre>
            <p style="margin-bottom:0;">The prebuilt IP configuration in the Core Config retrieves real-time
              account information from your external core banking system. To retrieve account
              information from Salesforce instead, modify the
              <kbd>financialAccountBalanceTypes</kbd> value in the
              FinancialAccountBalancesConfig from "CurrentPostedBalance" to "Current Posted
              Balance" (with spaces).
            </p>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountConfig": {
    "Status": ["Open", "Active"],
    "Types": ["Savings Account", "Checking Account"],
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false", "true"]
  },
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": ["CurrentPostedBalance"]
  }
}
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Funds Transfer to Own Account - Credit Card Payment Target</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": [
      "TotalBalance",
      "BalanceLastStatement",
      "MinimumPayment"
    ]
  },
  "FinancialAccountConfig": {
    "Status": ["Active"],
    "Types": ["Credit Card"],
    "Roles": ["Owner"],
    "isHeldAway": ["false"]
  }
}</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "FinancialAccountBalancesConfig": {
    "financialAccountBalanceTypes": [
      "Balance",
      "BalanceLastStatement",
      "MinimumPayment"
    ]
  },
  "FinancialAccountConfig": {
    "Status": ["Open", "Active"],
    "Types": ["Credit Card"],
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"]
  }
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Fee Reversal</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ 
  "FinancialAccountTransactionsConfig":{ 
    "transactionType": ["Fee"] },
  "FinancialAccountConfig": { 
    "Status": ["Active", "Closed", "Delinquent", "On Hold"], 
    "Types": ["Savings", "Checking", "Credit Card", "Mortgage", "Automotive Loan", "Automotive Lease", "Loan", "Investment Account", "Home Equity Line of Credit"], 
    "Roles": ["Owner"], 
    "isHeldAway": ["false"] 
  } 
}</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ 
  "FinancialAccountTransactionsConfig": { 
    "transactionType": ["Fee"] }, 
  "FinancialAccountConfig": { 
    "Status": ["Open", "Closed", "On Hold", "Pending", "Charge-off", "Declined", "Lost", "Paid out", "Withdrawn", "Active", "Expired", "Cancelled"], 
    "Types": ["Auto Loan", "Bank Account", "Checking Account", "Credit Card", "General Account", "HELOC", "Insurance Policy", "Investment Account", "Loan Account", "Mortgage", "Savings Account", "Treasury Service"], 
    "Roles": ["Primary Owner", "Joint Owner"], 
    "isHeldAway": ["false"] 
  } 
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Topic Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e72 ">Transaction Dispute Management</td>

          <td data-label="Core config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e75 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ 
  "FinancialAccountTransactionsConfig": { 
  "transactionType": ["Credit Card", "Credit", "Debit"] },
  "FinancialAccountConfig": { "Status": ["Active", "Delinquent", "On Hold"], "Types": ["Savings", "Checking", "Credit Card"], 
    "Roles": ["Owner"], 
    "isHeldAway": ["false"] 
  } 
}</code></pre>
          </td>

          <td data-label="Package config" class="slds-cell-wrap" style="vertical-align:top;" headers="d333021e78 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ 
  "FinancialAccountTransactionsConfig": { "transactionType": ["Credit Card", "Credit", "Debit"] }, 
  "FinancialAccountConfig": { 
     "Status": ["Open", "Active", "On Hold"], 
     "Types": ["Savings Account", "Checking Account", "Credit Card"],
     "Roles": ["Primary Owner", "Joint Owner"], 
     "isHeldAway": ["false"] 
  } 
}</code></pre>
          </td>

        </tr>
      </tbody>
    </table>