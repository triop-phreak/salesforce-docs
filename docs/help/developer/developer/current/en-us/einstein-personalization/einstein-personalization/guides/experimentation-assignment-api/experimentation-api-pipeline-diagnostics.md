---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87e6a0d7c0f14d57795d1a7e21dedf857661e0ce20313852f19d5c1de0498065
title: Experimentation Assignment API Pipeline Diagnostics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-personalization/einstein-personalization/guides/experimentation-assignment-api/experimentation-api-pipeline-diagnostics.md
canonical_url: https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/experimentation-api-pipeline-diagnostics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e2d006ad7530be51ab8abd3a19c3bbc8b846c1f026418c0887090b84e31d370
products:
  - Salesforce Personalization
---
# Experimentation Assignment API Pipeline Diagnostics

Experimentation assigns diagnostic codes to every request you make to the Experimentation Assignment API. The API returns these codes in the response for authenticated requests and includes them in the associated ExperimentationLog entry.

**important:** While diagnostic codes resemble HTTP status codes, they're specific to the Experimentation Assignment API. Don't interpret them as standard HTTP errors.

## Informational Diagnostic Codes

Informational codes indicate normal operation or minor processing notes that don't prevent the request from completing.

### 200: OK

The request executed successfully without unexpected issues.

### 204: NO_EXPERIMENT_QUALIFIED

**Diagnostic message:** No Experiment qualified

The individual doesn’t qualify for any of the associated experiments in the request.

## Processing and General 4XX Diagnostic Codes

Processing and general `4XX` diagnostic codes indicate issues that occurred due to client-side errors or issues with the request itself. Such errors typically require you to correct the request so that they can be processed successfully.

### 401: EXPERIMENT_NOT_CONFIGURED

**Diagnostic message:** Requested Experiment is not configured.

The Experimentation service cannot locate the experiment specified in the request. This issue occurs when:

- The experiment `name` or `ID` in the request contains a typo. Ensure the experiment details match the configuration in Data 360.
- The request uses an incorrect Tenant Specific Endpoint.
- A temporary network issue impacted the request. Retry the request after 30 seconds.
- Backend services failed to synchronize the experiment configuration. To resolve, edit and save the experiment, and then retry the request.
- The request contains conflicting IDs and names for multiple experiments.

### 406: TOO_MANY_REQUESTS

**Diagnostic message:** Too Many Requests

Internal backend services are handling a high volume of requests. If this occurs, the API returns an HTTP 429 response code. Throttle or hold-off your requests to resolve this issue.

### 420: NO_EXPERIMENTS_REQUEST

**Diagnostic message**: Request contained no experiments.

The request doesn't contain any valid experiments for processing. This error can occur if the service rejects all experiments in the request due to issues identified by codes `401` or `402`.

## Processing Stage and General 5xx Error Codes

### 500: UNEXPECTED_ERROR

**Diagnostic message:** Unexpected Error

The service encountered an error while formatting content for the `ExperimentationLog` or while recording request results.

### 501: INTERRUPTION

**Diagnostic message:** Server interrupted

A low-level server interruption prevented processing. Retry the request.

### 502: TIMEOUT

**Diagnostic message:** Timeout

This internal-only diagnostic code indicates that your request failed due to a timeout.

This internal code indicates a request timeout. While the service doesn't include this code in the response body, it triggers a `503 SERVICE UNAVAILABLE` response with the message "Timeout Exceeded".

### 503: MODEL_LOOKUP_FAILURE

**Diagnostic message:** Failed to lookup Experiments from Process Object Service

The service can't retrieve configuration information for the specified experiments.

While the service doesn't include this code in the response body, it's used in the message of an error response. If you encounter this error during a REST API request, it triggers a `503` response with the message "Failed to lookup tenant metadata".
