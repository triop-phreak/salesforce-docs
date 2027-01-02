---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be4aa9642727afcafaae55b908f03f5fa7b835810503541096d94b2c5d8bba29
title: Set Up Amazon RDS to Access Data from Salesforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/sf-connect-amazon-rds/guides/setup-AWS.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-amazon-rds/guide/setup-AWS.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9b67968902766ba063500f99f84c6c939e0b4a48898708c159bf6854ae39af1
products:
  - Salesforce Platform
---
# Set Up Amazon RDS to Access Data from Salesforce

Before you set up Amazon RDS to integrate with Salesforce, understand the considerations for GraphQL services to be compatible with Salesforce. The Lightning Experience provides a set of tools to manage structured data. Admins can create flows, reports, list views, and more with just a few clicks. The robust user interface is powered by a sophisticated data store, which is highly flexible to query data. If the data source is external to Salesforce and exposed via GraphQL, the GraphQL service must support the same set of operations to power the user interface.

This example image shows a list view that filters the list of Accounts by several fields, and then sorts by Billing State/Province. If a large number of results match the filter criteria, the list is paginated. To enable this user experience, the underlying external data store must support the operations.
![AmazonRDS](https://developer.salesforce.com/docs/media/List_filter_view.png)

The compatibility considerations for GraphQL services are similar to the [Custom Adapter for Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.salesforce_connect_apex.htm&type=5), which enables developers to write Apex code and handle requirements such as [unique IDs, pagination, sorting, filtering, and aggregation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_connector_concepts.htm). To help developers deliver the equivalent functionality via GraphQL, Salesforce and Amazon collaborated to create a template. Use the template to easily deploy to an AWS account and extend to your own database tables.

## Use the Partner Solution to Configure AWS

Complete these setup tasks for Amazon RDS to connect with the Salesforce Connect adapter for GraphQL and access external data in Salesforce.

1. Obtain an AWS account that you can use to set up and test your configuration.
   If you don’t have an AWS account, see [How do I create and activate a new AWS account?](https://repost.aws/knowledge-center/create-and-activate-aws-account)
2. Run our AWS CloudFormation template to set up the Amazon AppSync GraphQL schema for integration with Amazon RDS. This AWS Partner Network [Blog Post](https://aws.amazon.com/blogs/apn/how-to-resolve-customer-issues-faster-with-salesforce-connect-and-amazon-rds-integration/) walks you through the steps.

   - Use this [CloudFormation template](https://github.com/salesforce-misc/salesforce-connect-appsync-rds-postgresql/blob/main/templates/salesforce-connect-appsync-rds-postgresql-new-vpc.template.yaml) to deploy this to a new Virtual Private Cloud (VPC) in your AWS account.
   - Use this [CloudFormation template](https://github.com/salesforce-misc/salesforce-connect-appsync-rds-postgresql/blob/main/templates/salesforce-connect-appsync-rds-postgresql-existing-vpc.template.yaml) to deploy this to an existing Virtual Private Cloud (VPC) in your AWS account. Note that you’ll need to supply the identifier for the VPC during the install process.

3. Note the Amazon Resource Name (ARN) from the Secrets Manager.
   A secret stores the credentials to access the database instance via AppSync GraphQL API. The secret captures the administrative password of the Amazon RDS database. You can find the ARN for your secret in the Secrets Manager console on the secret details page.

   1. Open the [Secrets Manager console](https://console.aws.amazon.com/secretsmanager/).
   2. From the list of secrets, choose your secret.

      Based on the configuration, the secret would be _/graphqlrdsserverless/dbsecret_ (for ServerlessCluster) or _/graphqlrds/dbsecret_ (for StandardCluster).

   3. Under Secret ARN, locate and copy the ARN.

4. Validate the Amazon RDS configuration with a test SQL query.
   1. From the AWS Console, go to your Amazon RDS.
   2. On the navigation menu, choose the Query editor.
   3. Under **Database instance or cluster**, find and connect to your database cluster.
   4. Under Database username, choose **Connect with a Secrets Manager ARN**.
      - Enter the ARN that you noted from the Secrets Manager.
      - Enter the name of the database as _graphqlrds_ or _graphqlrdsserverless_.
   5. Enter this SQL query in the query window, and choose **Run** to validate the RDS configuration.
      ```
      SELECT * FROM graphqlsample.my_order WHERE order_id = 'ORD-100';
      ```
5. Test the AppSync API’s connection to the database with a GraphQL query.

   1. Open the Amazon AppSync console, and choose the GraphQL API that AWS CloudFormation template created.
   2. Choose the **Queries** tab.
   3. In the **Queries** pane, paste this GraphQL query.
      This example GraphQL query is functionally the same as the SQL query executed to validate the Amazon RDS configuration.
      ```
      query MyQuery {
            graphqlsample_MyOrder(where: {OrderId: {eq: "ORD-100"}}) {
              edges {
                node {
                  OrderDate
                  SourceIpAddress
                  CustomerId
                  Status
                  TotalCost
                }
              }
          }
      }
      ```

6. Choose **Execute query** (the orange play button).
   It can take a few minutes for the first set of the query results to appear in the results pane because of [Lambda’s cold start](https://docs.aws.amazon.com/lambda/latest/operatorguide/execution-environments.html).

   ```
   {
   "data": {
    "graphqlsample_MyOrder": {
      "edges": [
        {
          "node": {
            "OrderDate": "2022-09-13T10:10:01Z",
            "SourceIpAddress": "169.114.197.175",
            "CustomerId": "CUST-3675",
            "Status": "Placed",
            "TotalCost": 500.55
          }
          }
      ]
      }
    }
   }
   ```

7. Test the authentication setting of the AppSync’s GraphQL API when an HTTP call originates from outside the AWS console.
   To validate connectivity and authentication for an HTTP call that the Salesforce Connect adapter makes to Amazon AppSync, ping the GraphQL API endpoint with the [API key](https://docs.aws.amazon.com/appsync/latest/devguide/security-authz.html#api-key-authorization) using this curl (or Postman). Note the API key to store as the [authentication parameter](https://help.salesforce.com/s/articleView?id=xcloud.nc_custom_headers_and_api_keys.htm&type=5) for an external credential principal in Salesforce.
   ```
   curl -XPOST -H "Content-Type:application/graphql" -H
   "x-api-key:YOUR-API-key" -d '{ "query": "query MyQuery
   {graphqlsample_MyOrder(where: {OrderId: {eq: \"ORD-100\"}})
   {edges {node {OrderDate SourceIpAddress CustomerId Status TotalCost}}}}" }'
   https://YOUR-APPSYNC-ENDPOINT/graphql
   ```
   If the authentication settings are validated, the data returned must look similar to this result (formatted for readability).
   ```
   {
   "data": {
    "graphqlsample_MyOrder": {
      "edges": [
        {
          "node": {
            "OrderDate": "2022-09-13T10:10:01Z",
            "SourceIpAddress": "169.114.197.175",
            "CustomerId": "CUST-3675",
            "Status": "Placed",
            "TotalCost": 500.55
          }
        }
      ]
     }
    }
   }
   ```
