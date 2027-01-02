---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5052fb3c450b60afac1085ac88c0945d7b26b528ebe8699ce094cbc941734a4
title: Amazon S3 Bucket Policy and KMS Condition Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awss3/c360-a-awss3-bucket-policies-reference.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-bucket-policies-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0e08285e5c2e97a9ad6d82ea76492f4272a35a53a1b40cd2c7be7241c7021b0
products:
  - Data 360
---
# Amazon S3 Bucket Policy and KMS Condition Reference

When connecting Amazon S3 to Data 360, you configure permissions across multiple AWS policy layers: the S3 bucket policy, the KMS key policy, and the IAM user policy. These are quick-lookup tables for required permissions, condition placement, and common error resolution.

## Accessing SSE-KMS Encrypted Objects

Server-Side Encryption with AWS Key Management Service (SSE-KMS) encrypts your S3 objects at rest by using customer-managed KMS keys. When your S3 bucket uses SSE-KMS, Data 360's access flow involves two AWS services: S3 for object retrieval and Key Management Service (KMS) for decryption.

When Data 360 retrieves an SSE-KMS encrypted object from your S3 bucket, two API calls happen in sequence. Both calls share the principal (the Data 360 IAM user), but they differ in which one physically calls the API and what network context the request carries.

### Step 1: Data 360 Calls S3 GetObject

The Data 360 IAM user calls the S3 `GetObject` API to retrieve your object. This request travels through your VPC endpoint, so it carries VPC context attributes such as `aws:SourceVpce` and `aws:SourceVpc`. Your bucket policy can evaluate these attributes to enforce network restrictions.

### Step 2: S3 Calls KMS Decrypt on Behalf of the IAM User

S3 detects that the object is encrypted with SSE-KMS and automatically calls the KMS `Decrypt` API to retrieve the data key. While S3 is the caller that physically makes this API request, the principal on the KMS request remains your Data 360 IAM user (S3 is acting on their behalf). This is why your KMS key policy must grant `Decrypt` access to the Data 360 IAM user, not to the S3 service.

However, because the call originates in S3's service infrastructure (not the IAM user's client), the request doesn't carry your VPC's network context. This means `aws:SourceVpce` and `aws:SourceVpc` conditions on the KMS key policy will not match, even though the principal is correct.

Your Data 360 IAM user is the **principal** on the KMS request, but **S3 is the caller** that physically makes the API call. Identity-based conditions (who is requesting) work correctly on the KMS key policy. Network-based conditions (where the request originates) don't, because the call originates from S3's infrastructure, not from your VPC endpoint.

### Access Flow Summary

This figure describes data flow from the Data 360 IAM user through your VPC endpoint to S3, then S3's service-to-service call to KMS for decryption. The IAM user is the principal on both calls, but only the S3 call carries VPC context.

```
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│    Data 360      │     │   VPC Endpoint   │     │   Amazon S3      │     │    AWS KMS       │
│   (IAM User)     │────>│   (VPCE)         │────>│   (GetObject)    │────>│   (Decrypt)      │
└──────────────────┘     └──────────────────┘     └──────────────────┘     └──────────────────┘
  Caller: IAM User       VPC context: Yes          Bucket policy: Yes       Caller: S3 Service
                                                                            Principal: IAM User
                                                                            VPC context: No
```

### VPC Conditions on KMS Key Policies

Don't add `aws:SourceVpce` or `aws:SourceVpc` conditions to the KMS key policy. Adding these conditions causes encrypted object retrieval to fail with an `AccessDenied` error. When S3 decrypts objects that use SSE-KMS, S3's service infrastructure makes the KMS API call. This call doesn't carry your VPC context, so VPC conditions evaluate to false and KMS denies the request.

## How This Configuration Meets VPC Security Requirements

If your security team verifies whether the configuration satisfies VPC-scoped access requirements, this table summarizes how each control layer contributes.

| Security Requirement        | How It's Met                                                                                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| S3 access restricted to VPC | Your bucket policy denies all S3 requests from the Data 360 IAM user that don't originate from your designated VPC endpoint.                                                                           |
| KMS access restricted to S3 | Your KMS key policy uses the `kms:ViaService` condition to make sure that the key is used by the S3 service. The IAM user can't call KMS directly.                                                     |
| No direct KMS access path   | Because the IAM user can only reach S3 through your VPC endpoint, and only S3 can trigger KMS, the full operation is functionally VPC-scoped end-to-end.                                               |
| Audit trail maintained      | CloudTrail logs capture both the S3 GetObject call (showing the IAM user and VPC endpoint) and the KMS Decrypt call (showing S3 as the caller on behalf of the IAM user), providing full traceability. |

There's no path for the Data 360 IAM user to decrypt data outside your VPC. Your bucket policy denies requests that don't originate from your VPC endpoint, and your KMS key policy restricts decryption to the S3 service only. These two controls together enforce VPC-scoped access without requiring a VPC condition on the KMS key policy.

Your bucket policy controls who can reach S3. Your KMS key policy controls what can trigger decryption. Don't conflate the two. VPC endpoint restrictions belong at the S3 layer. Scope KMS access to the S3 service via `kms:ViaService`, not via network conditions.

## S3 Permissions for Ingestion

| Permission             | Description                          |
| ---------------------- | ------------------------------------ |
| `s3:GetBucketLocation` | Retrieve the region of the S3 bucket |
| `s3:GetObject`         | Retrieve objects from the S3 bucket  |
| `s3:ListBucket`        | List the contents of the S3 bucket   |

## S3 Permissions for Activation

Activation requires all ingestion permissions plus write and delete access.

| Permission             | Description                          |
| ---------------------- | ------------------------------------ |
| `s3:DeleteObject`      | Delete objects from the S3 bucket    |
| `s3:GetBucketLocation` | Retrieve the region of the S3 bucket |
| `s3:GetObject`         | Retrieve objects from the S3 bucket  |
| `s3:ListBucket`        | List the contents of the S3 bucket   |
| `s3:PutObject`         | Write objects to the S3 bucket       |

## Where to Apply Each Condition

Use this table to verify that you apply each condition and permission to the correct policy layer.

| Condition              | Bucket Policy     | KMS Key Policy      | IAM User Policy       |
| ---------------------- | ----------------- | ------------------- | --------------------- |
| `aws:SourceVpce`       | Yes               | No                  | Yes                   |
| `aws:SourceVpc`        | Yes (alternative) | No                  | Not applicable        |
| `kms:ViaService`       | Not applicable    | Recommended         | Yes                   |
| KMS Decrypt permission | Not applicable    | Yes (in key policy) | Depends on key policy |
