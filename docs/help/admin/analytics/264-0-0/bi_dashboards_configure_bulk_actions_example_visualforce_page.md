---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc757ff606c03a27594d03dd8e1168700c4ee28c046676064613b918dda26b0f
title: Create a Visualforce Page That Executes the Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboards_configure_bulk_actions_example_visualforce_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_configure_bulk_actions_example_visualforce_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4417528e23ee9d196e3bc89b5e6d8de32cdc7833979b03704258d400a7d6f49
description: The Visualforce page calls the methods defined in the Apex controller class to invoke the action and provide a status on the tasks.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create a Visualforce Page That Executes the Action

The Visualforce page calls the methods defined in the Apex controller class to invoke the action and provide a status on the tasks.

1. From setup, enter Visualforce in the Quick Find box.
2. Select **Visualforce Pages**.
3. Click **New**.
4. Enter the Visualforce page label and description.
    
    ![Define the details about the Visualforce page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_bulk_action_visualforce_page.png)
5. Replace the existing markup with this code.
    
    ```
    <apex:page controller="CreateOpportunitiesController" action="{!init}" showheader="false" sidebar="false" standardStylesheets="false" title="Create Opportunities" >
        <apex:stylesheet value="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.6/css/bootstrap.min.css"/>
    
    /* Use jQuery to process API calls */
        <apex:includeScript value="https://code.jquery.com/jquery-3.1.0.min.js"/>
        <style>
            th {
                width: 50%;
            }
            h4 {
                font-size: 24px;
            }
            table {
                font-size: 20px;
                width: 100%;
            }
        </style>
        <div class="container-fluid">
    
    /* Add HTML table to the Visualforce page that shows the accounts, the opportunity creation status, and then finally the new opportunity name */
            <h4 id="message">Querying Accounts...</h4>
            <table name="results" id="results" data-role="table" class="table-bordered table-striped table-responsive">
                <thead><tr><th>Account</th><th>Opportunity</th></tr></thead>
                <tbody></tbody>
            </table>
        </div>
        
        <script>
            $(function() {
                $.ajaxSetup({
                    headers: {"Authorization": 'Bearer {!$Api.Session_ID}'}
                });
                
                setTimeout(executeQuery, 1000);
            });
    
    /* Executes the SAQL query and displays the resulting accounts. Note: Account.Name and AccountId referenced below refer to the dataset field names. Update them to match your dataset fields. */                
            function executeQuery() {
                // Replace this with the actual SAQL query needed to fetch data for this page
                var query = {};
                query.statements = "{!JSENCODE(query)}";
                var queryObj = {query: query.statements};
                $.ajax({
                    type: 'POST',
                    url: '/services/data/v39.0/wave/query',
                    data: JSON.stringify(queryObj),
                    contentType: 'application/json',
                    success: function(data) {
                        $('#message').html('Creating Opportunities...');
                        var record = null;
                        var row = null;
                        $('#results tbody').empty();
                        
                        for (var i = 0; i < data.results.records.length; i++) {
                            record = data.results.records[i];
                            row = $('<tr>');
                            row.append($('<td>').html(record['Account.Name']));
                            row.append($('<td class="' + record.AccountId + '">').html('Creating...'));
                            $('#results tbody').append(row);
                        }
                        
                        setTimeout(function() {createOpportunities(data.results.records);}, 1000);
                    },
                });
            }
    
    /* Calls the Apex controller method that creates opportunities for each account and returns the opportunity name for each account to the HTML table. */
            function createOpportunities(accountRecords) {
                CreateOpportunitiesController.create(accountRecords, function(result, event) {
                    console.log(result);
                    if (event.status) {
                        for (var i = 0; i < accountRecords.length; i++) {
                            $('td.' + accountRecords[i].AccountId).html(result[accountRecords[i].AccountId]);
                        }
                        $('#message').html(accountRecords.length + ' Opportunities Created');
                    }
                    else {
                        $('#message').html('Error: ' + event.message);
                    }
                });
            }
        </script>
    </apex:page>
    ```
6. Click **Save**.