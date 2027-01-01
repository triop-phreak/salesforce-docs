---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f17f0d9f53c2411c9e73cd6b446d0c0d52a7bdf70c0265184291d42ac73ac0cf
title: Perform Data-in-Transit (DIT) Key Change using AWS Lambda
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_perform_data_in_transitditkey_change_using_aws_lambda_241290.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_perform_data_in_transitditkey_change_using_aws_lambda_241290.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da876dd10b4c814cb80e17c0e57aa752236bcd47a80218fa7362dd82d43d328a
description: Instead of giving broad permissions to EC2 hosts in the cluster, you can use AWS Lambda for performing that particular operation and granting the required permissions. You can then call AWS Lambda from SFDC directly, or from the Kubernetes cluster if necessary.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Perform Data-in-Transit (DIT) Key Change using AWS Lambda

Instead of giving broad permissions to EC2 hosts in the cluster, you can use AWS Lambda for performing that particular operation and granting the required permissions. You can then call AWS Lambda from SFDC directly, or from the Kubernetes cluster if necessary.

The implemented solution is based on the following assumptions:

- AWS IAM user name is `sfdc_<env_name>`, for example, `sfdc_dev2, sfdc_testbackup`, etc.
- API gateway endpoint is `/rotate-keys`.
- API gateway HTTP method to call is `PUT`.
- AWS Lambda function must have the following roles to rotate keys: `iam:DeleteAccessKey`, `iam:CreateAccessKey`.

You can apply the following Lamda code to create the Lamda function:

```
---
swagger: "2.0"
info:
  version: "2019-01-14T03:05:51Z"
  title: "sandbox-vlocity-rotate-user-secret"
host: "6nznpsmjjg.execute-api.ap-southeast-2.amazonaws.com"
basePath: "/dev"
schemes:
- "https"
paths:
  /rotate-keys:
   put:
    produces:
    - "application/json"
    responses:
     200:
      description: "200 response"
      schema:
       $ref: "#/definitions/Empty"
    security:
    - sigv4: []
    x-amazon-apigateway-integration:
     uri:
"arn:aws:apigateway:ap-southeast-2:lambda:path/2015-03-31/functions/
arn:aws:lambda:ap-southeast-2:181293899507:function:sandbox-vlocity-rotate-keys/
invocations"
  responses:
   default:
    statusCode: "200"
  passthroughBehavior: "when_no_match"
  httpMethod: "POST"
  contentHandling: "CONVERT_TO_TEXT"
  type: "aws"
 options:
  consumes:
  - "application/json"
  produces:
  - "application/json"
  responses:
   200:
   description: "200 response"
   schema:
    $ref: "#/definitions/Empty"
   headers:
    Access-Control-Allow-Origin:
     type: "string"
    Access-Control-Allow-Methods:
     type: "string"
    Access-Control-Allow-Headers:
     type: "string"
  x-amazon-apigateway-integration:
   responses:
    default:
     statusCode: "200"
     responseParameters:
      method.response.header.Access-Control-Allow-Methods:
"'DELETE,GET,HEAD,OPTIONS,PATCH,POST,PUT'"
 method.response.header.Access-Control-Allow-Headers: "'Content-
Type,Authorization,X-Amz-Date,X-Api-Key,X-Amz-Security-Token'"
 method.response.header.Access-Control-Allow-Origin: "'*'"
 requestTemplates:
  application/json: "{"statusCode": 200}"
   passthroughBehavior: "when_no_match"
   type: "mock"
securityDefinitions:
 sigv4:
  type: "apiKey"
  name: "Authorization"
  in: "header"
  x-amazon-apigateway-authtype: "awsSigv4"
definitions:
 Empty:
  type: "object"
  title: "Empty Schema"
```