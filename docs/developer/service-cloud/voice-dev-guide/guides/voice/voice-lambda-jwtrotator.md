---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93b841efd6da1b17e730f0d4d5edd34576a65f7b8519e7fe81eabbe469975a79
title: JwtTokenRotatorFunction Lambda Function
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-lambda-jwtrotator.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-lambda-jwtrotator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b083f17b1b32e77766df392ba629c50fb4a4c9bc4fb38d192a0e94dc1860233c
products:
  - Service Cloud Voice
---

# JwtTokenRotatorFunction Lambda Function

The `JwtTokenRotatorFunction` Lambda function generates a JSON Web Token (JWT) and stores it in AWS Secrets Manager so that Amazon Connect can authenticate its connection to Salesforce to support real-time streaming for Agentforce Voice on Amazon Connect.

## Configuration

If Salesforce manages your Amazon Connect instance, this Lambda function is deployed automatically when you update your contact center to version 22.1 or later. If you manage your own Amazon Connect instance, perform these steps to deploy the Lambda function and generate a valid token.

1. Deploy this Lambda function using the `SalesforceJwtRotatorNonScvStack.yaml` CloudFormation stack. The `JwtTokenRotatorScheduledRule` Amazon EventBridge rule triggers this function every 55 minutes. The function uses the environment variables in [Table 1](#table-1-environment-variables), which are set at deployment time.
2. Open the configuration secret in AWS Secrets Manager and replace the placeholder value in the `<identity>-scrt-jwt-auth-private-key` field with your RSA private key. The function can’t generate a valid token until you complete this step.

## Usage

This function runs automatically and requires no manual invocation or contact-flow configuration. On each scheduled trigger, the function reads the Salesforce Org ID, identity name (Call Center or Messaging Channel API name), and RSA private key from the configuration secret. It then signs a new JWT with a 60-minute validity period and a unique token ID, and writes it to the JWT secret, overwriting the previous value.

Amazon Connect reads the JWT secret at call time and presents the token as a bearer token in the Authorization header of its WebSocket upgrade request to Salesforce.

For multiorg deployments, pass `SECRET_NAME` and `JWT_SECRET_NAME` as input parameters instead of setting them as environment variables. This allows a single Lambda to serve multiple call centers. See [Table 2](#table-2-input-attributes) for the corresponding input attributes.

### Table 1: Environment Variables

| Variable              | Description                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `SECRET_NAME`         | Name of the secret that stores your Salesforce org details and private key.                                              |
| `JWT_SECRET_NAME`     | Name of the secret where the generated JWT is stored.                                                                    |
| `INCLUDE_ROLES_CLAIM` | When set to `true`, includes a voice agent role in the token. Required when you manage your own Amazon Connect instance. |
| `LOG_LEVEL`           | Sets the detail level for the Lambda function logs.                                                                      |

### Table 2: Input Attributes

| Attribute       | Description                                                                    |
| --------------- | ------------------------------------------------------------------------------ |
| `secretName`    | Overrides `SECRET_NAME` for this invocation. Used in multiorg deployments.     |
| `jwtSecretName` | Overrides `JWT_SECRET_NAME` for this invocation. Used in multiorg deployments. |

### Table 3: Output Attributes

| Attribute    | Description                                                                                                                           |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| `statusCode` | Returns `200` on success.                                                                                                             |
| `message`    | Returns `JWT token rotated successfully` on success. On failure, the function returns an error and the existing token doesn’t change. |
