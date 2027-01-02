---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c7c1dc921db41df9ad3b5b6c6477d9b4214352286661d3a1fe330f337d38844a
title: Performance Benchmarks
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/idp/performance-benchmark.md
canonical_url: https://docs.mulesoft.com/idp/performance-benchmark
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e2cb856e1fda4702c30e77ce6879cf4404ef583584d0bb01b584f92119c47b63
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
---
product: IDP
---

# Performance Benchmarks

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft Intelligent Document Processing (IDP) performance benchmarks demonstrate how IDP performs
under controlled test scenarios, including document processing speed, system scaling behavior, and
response times under normal and peak load conditions. Use these metrics for capacity planning, SLA
establishment, and workload design.

## Understanding Benchmark Metrics

The benchmark data serves as planning and design guidance for IDP implementations. These results
support:

- Capacity planning: P95 latency values provide baselines for SLA planning

- Workload design: Typical loads near "moderate" ranges deliver predictable performance

- Load management: Peak throughput is supported, though brief queuing may occur

- Expectation setting: Performance can vary by document size, complexity, or network conditions

Use P95 latency as the baseline for SLA and capacity planning while keeping typical loads within
moderate ranges for optimal performance stability.

## Test Configuration

The benchmarks were conducted using controlled test scenarios to measure IDP performance across
multiple workload conditions.

<table><colgroup><col> <col></colgroup><thead><tr><th>Component</th><th>Details</th></tr></thead><tbody><tr><td><p>Environment</p></td><td><p>STGX</p></td></tr><tr><td><p>Document Type</p></td><td><p>4.5MB single-page document</p></td></tr><tr><td><p>Pods</p></td><td><p>12-15 (autoscaling enabled)</p></td></tr><tr><td><p>Concurrency</p></td><td><p>30 concurrent threads</p></td></tr><tr><td><p>Testing Tool</p></td><td><p>JMeter</p></td></tr><tr><td><p>Test Duration</p></td><td><p>15 minutes per scenario</p></td></tr></tbody></table>

## Latency Types

When submitting documents to IDP, two timing measurements are critical for understanding system
performance.

<table><colgroup><col> <col></colgroup><thead><tr><th>Latency Type</th><th>Description</th></tr></thead><tbody><tr><td><p>Initial Response Latency</p></td><td><p>Time from submission (POST) to acknowledgment that processing started</p></td></tr><tr><td><p>Complete Operation Latency</p></td><td><p>End-to-end time from submission until processed data is available via GET or callback</p></td></tr></tbody></table>

## Performance Benchmarks

The following performance metrics demonstrate IDP behavior under controlled load conditions with
4.5MB single-page documents.

### Key Metrics Summary

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Metric</th><th>P50 (Typical)</th><th>P95 (High Load)</th><th>P99 (Extreme Peak)</th></tr></thead><tbody><tr><td><p>Initial Response Latency</p></td><td><p>0.59s</p></td><td><p>1.32s</p></td><td><p>2.57s</p></td></tr><tr><td><p>Complete Operation Latency</p></td><td><p>7.61s</p></td><td><p>11s</p></td><td><p>13.38s</p></td></tr></tbody></table>

### Throughput and Scaling

- **Throughput:** ~2,000 requests per minute per tenant at peak load

- **Autoscaling:** Automatically scaled from 12 to 15 nodes under load

- **Queue Management:** Pending queue depth remained below 1,000 messages

- **Reliability:** 0% error rate with no 4xx or 5xx errors observed

## SLA Performance Guidelines

<table><colgroup><col> <col> <col> <col> <col> <col></colgroup><thead><tr><th>Load Scenario</th><th>Requests per Minute</th><th>Average Latency</th><th>P95 Latency</th><th>Error Rate</th><th>Configuration</th></tr></thead><tbody><tr><td><p>Moderate Load</p></td><td><p>~600 requests per minute</p></td><td><p>Initial: 0.5s<br>Complete: 8.5s</p></td><td><p>Initial: 0.5s<br>Complete: 8.46s</p></td><td><p>0.49%</p></td><td><p>5 threads for 15 minutes</p></td></tr><tr><td><p>Peak Load</p></td><td><p>2,000+ requests per minute</p></td><td><p>Initial: 1.3s<br>Complete: 11s</p></td><td><p>Initial: 1.32s<br>Complete: 11s</p></td><td><p>0%</p></td><td><p>30 threads for 15 minutes</p></td></tr></tbody></table>

## Performance Insights

The benchmark results provide key insights into IDP response times and system reliability
characteristics under various load conditions.

### Response Times

- IDP acknowledges document submissions in under 1.5 seconds, even during heavy load

- End-to-end document processing completes in 7-11 seconds on average

- Response times remain consistent across different load scenarios

### Scaling and Reliability

- System auto-scales under pressure to sustain throughput up to ~2,000 requests per minute per
  tenant

- No processing errors or performance degradation observed up to 30 concurrent threads

- Workloads can be confidently planned within these ranges for stable, high-volume document
  processing

## System Specifications

The following specifications define system limits and infrastructure capabilities for IDP document
processing and platform requirements.

### Document Support

<table><colgroup><col> <col></colgroup><thead><tr><th>Specification</th><th>Value</th></tr></thead><tbody><tr><td><p>Maximum File Size</p></td><td><p>10MB</p></td></tr><tr><td><p>Document Complexity Impact</p></td><td><p>Minimal for single-page documents; multi-page documents may show proportionally longer completion times</p></td></tr><tr><td><p>Supported Formats</p></td><td><p>Standard document formats supported by IDP</p></td></tr></tbody></table>

### Infrastructure Details

<table><colgroup><col> <col></colgroup><thead><tr><th>Component</th><th>Details</th></tr></thead><tbody><tr><td><p>Test Region</p></td><td><p>STGX</p></td></tr><tr><td><p>Autoscaling</p></td><td><p>Confirmed across all test runs</p></td></tr><tr><td><p>Recovery Requirements</p></td><td><p>No 404/429/5xx errors; recovery not required during testing</p></td></tr><tr><td><p>Failover Behavior</p></td><td><p>Not applicable during test scenarios</p></td></tr></tbody></table>

## Considerations

The following considerations provide guidance for planning IDP implementations and understanding
factors that influence performance in production environments.

### Planning Recommendations

- Use these benchmarks as design guidance rather than hard performance limits

- Plan capacity using P95 latency values for SLA establishment

- Maintain workloads within moderate ranges for predictable performance

- Monitor queue depth and scaling behavior during production deployments

### Performance Variables

- Document size and complexity can impact processing times

- Network conditions may affect response times

- Concurrent load levels influence overall system performance

- Autoscaling behavior adapts to sustained load patterns
