---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 330de90c9c72d7e01aba866ceb0ea9875d8b4774cdc2822884c4a663f01bd56f
title: Introducing Hyperforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_introducing_hyperforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_introducing_hyperforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cece0c73fa583e3518e6dd1610cb455bcc45d302a9a6218895ec76aafc2ae62
description: Learn what Hyperforce is and how it benefits your org, and get answers to common questions about security and compliance, and resilience.
products:
  - Cross Cloud
release: "264"
---
# Introducing Hyperforce

Learn what Hyperforce is and how it benefits your org, and get answers to common questions about security and compliance, and resilience.

## What Is Salesforce Hyperforce?

**Hyperforce** is the next-generation Salesforce infrastructure architecture, built for the public cloud. Unlike Salesforce's traditional first-party data centers — which are composed of physical hardware — Hyperforce infrastructure is defined and managed as code. This allows Salesforce to deliver the Salesforce platform and applications rapidly and reliably to locations worldwide, giving customers more choice and control over data residency.

To see additional information on Hyperforce, please watch this [introductory video](https://play.vidyard.com/waiLLbsnZszCzeTaL76rP1.html).

Salesforce products running on Hyperforce benefit from:

- **Data Residency:** Customers can serve employees and customers globally while choosing the region where their data resides for compliance purposes.
- **Scalability:** Organizations can grow and scale their business more flexibly and sustainably on Hyperforce.
- **Security:** Hyperforce is secure by default, with least-privileged access controls, zero-trust network principles, and encryption of customer data at rest and in transit.
- **Privacy:** Hyperforce provides comprehensive privacy standards that give customers control and transparency over their data.
- **Agility:** Hyperforce provides no downtime for standard releases, and delivers faster development and test environments. Note: Downtime may be required during org migrations or major technology upgrades.

By providing a common foundation for deploying application stacks, Hyperforce accelerates Salesforce's ability to innovate across product clouds and deliver additional business value to customers.

_Note: This document is for informational purposes only and is not part of any legal or binding agreement. Policies and practices described here are subject to change at Salesforce's sole discretion._

## Hyperforce FAQ — General

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3867e98">Common Questions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3867e101">Answers</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e98 ">What Salesforce products are available on Hyperforce?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e101 ">For the most up-to-date information about products and services available on
              Hyperforce, see the <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/hyperforce-security-privacy-and-architecture.pdf" target="_blank">Hyperforce Security, Privacy and Architecture (SPARC)
                document</a> on the <a href="https://trust.salesforce.com/en/trust-and-compliance-documentation/" target="_blank">Trust and Compliance Documentation</a>
              site.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e98 ">On which public cloud providers does Hyperforce run?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e101 ">Hyperforce is available on Amazon Web Services (AWS) in 18 countries, on Google
              Cloud in the United States and, starting in early 2027, on Google Cloud in Germany,
              subject to our <a href="https://investor.salesforce.com/financials/safe-harbor/default.aspx" target="_blank">Safe Harbor</a> disclosures. Salesforce manages
              infrastructure placement based on technical and operational factors. Customers with
              documented regulatory or contractual requirements that preclude the use of specific
              cloud providers should contact their Salesforce account team.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e98 ">Are there differences in Hyperforce depending on the public cloud
              provider?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e101 ">Customer orgs that move from Salesforce-managed first-party data centers to
              Hyperforce will experience feature parity regardless of the public cloud provider.
              However, some products and features may be initially unavailable on Hyperforce on
              Google Cloud. Until they become available on Google Cloud, those products and
              features run on Hyperforce on AWS.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e98 ">Is Salesforce Express Connect available on Hyperforce?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e101 ">
              <p>No. Hyperforce runs on public cloud providers such as Amazon Web Services (AWS)
                and Google Cloud. <a href="https://www.salesforce.com/campaign/salesforce-express-connect/" target="_blank">Salesforce Express Connect</a> (SEC) provides
                direct network connectivity only to Salesforce-operated (first-party) data
                centers, not to Hyperforce. Customers who need direct network connectivity to
                Hyperforce should contact their telecom provider for an alternative before
                upgrading. The recommended solution for Hyperforce on AWS uses <strong>AWS Direct
                  Connect (DX) with a Public Virtual Interface (VIF)</strong>. See <a href="https://aws.amazon.com/blogs/apn/how-to-access-salesforce-hyperforce-securely-and-reliably-with-aws-direct-connect/" target="_blank">How to Access Salesforce Hyperforce Securely and
                  Reliably with AWS Direct Connect</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.hf_aws_direct_connect.htm&amp;release=264.0.0&amp;type=5" title="Set up AWS Direct Connect (DX) to create a private network connection between your corporate network and Hyperforce on AWS.">Set Up AWS Direct Connect (DX)
                  for Hyperforce</a>. The AWS DX solution is in addition to SEC, not a
                replacement.</p>
              <p style="margin-bottom:0;">For Google Cloud, Salesforce recommends adopting <a href="https://peering.google.com/#/options/verified-peering-provider" target="_blank">Google’s Verified Peering Provider (VPP)</a>
                program.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e98 ">Are there additional costs for Hyperforce?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e101 ">No. There is no additional cost associated with residing on the Hyperforce
              infrastructure.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e98 ">How do I know where my org is located on Hyperforce?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e101 ">Check your org's instance name by <a href="https://help.salesforce.com/s/articleView?id=xcloud.hf_view_instance_information.htm&amp;release=264.0.0&amp;type=5" title="Find your Salesforce instance name in Company Information or on the Salesforce Status site, and learn how to tell whether your instance is on Hyperforce.">Viewing instance information for your Salesforce
                Organization</a>, then verify whether that instance is on Hyperforce as
              described in <a href="https://help.salesforce.com/s/articleView?id=xcloud.hf_where_is_my_instance.htm&amp;release=264.0.0&amp;type=5" title="Learn how Salesforce hosts orgs on first-party and Hyperforce infrastructure, and find the countries, public cloud providers, and regions where Hyperforce instances are located.">Where
                is my Salesforce instance located</a>. For
              instance details including location and maintenance windows, visit <a href="https://my.trust.salesforce.com/" target="_blank">my.trust.salesforce.com</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e98 ">What happens to my Hyperforce trial org when I convert to a paid
              subscription?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e101 ">When you convert a trial org to active, paid status, trial services are briefly
              unavailable while Salesforce migrates your org to a production instance.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e98 ">Are Hyperforce instances listed on the Salesforce Trust site?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e101 ">Yes. All Hyperforce instances accepting customer traffic are listed on <a href="https://status.salesforce.com/" target="_blank">Salesforce
                Trust site</a>. After upgrading, subscribe to Trust notifications for your new
              instance. See the <a href="https://trust.salesforce.com/en/trust-and-compliance-documentation/" target="_blank">Trust Notification User Guide</a> for
              instructions.</td>

          </tr>
        </tbody>
      </table>

## Hyperforce FAQ — Technical Considerations

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3867e268">Common Questions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3867e271">Answers</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e268 ">Is HTTP/1.0 supported in Hyperforce?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e271 ">
              <p>HTTP/1.0 is supported on Hyperforce at full parity with Salesforce's first-party
                (1P) datacenters. There is no plan to block or restrict HTTP/1.0 traffic on
                Hyperforce — an earlier enforcement mechanism that was introduced in 2022 was
                subsequently removed and is no longer active. While HTTP/1.0 remains functional,
                Salesforce strongly recommends upgrading to HTTP/1.1 or HTTP/2 for improved
                performance and security.</p>
              <p>HTTP/1.1 introduced persistent connections and chunked transfer encoding. HTTP/2,
                which is generally available on Hyperforce, delivers multiplexing, header
                compression, and server push over TLS — all of which reduce latency significantly
                for Salesforce API and UI traffic.</p>
              <p style="margin-bottom:0;"><strong>Important behavior on HTTP/2:</strong> HTTP/2 transmits all headers in lowercase
                per <a href="https://www.rfc-editor.org/rfc/rfc9113" target="_blank">RFC 9113</a>. If your integration reads HTTP response
                headers in a case-sensitive manner, update it to handle lowercase header
                names.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e268 ">TLS Requirements on Hyperforce</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e271 "><strong>Minimum TLS version:</strong> TLS 1.0 and TLS 1.1 have been disabled on
              Hyperforce since March 2020. TLS 1.2 is the minimum supported version. TLS 1.3 is
              also supported.</td>

          </tr>
        </tbody>
      </table>

## Hyperforce FAQ — Security, Compliance, and Contracts

 
| Common Questions | Answers |
| --- | --- |
| What certificates and audits are available on Hyperforce? | Salesforce has security controls and audits in place for services on Hyperforce. Review the [Salesforce Compliance](https://compliance.salesforce.com/en/services) portal for your applicable region and service. Be sure to bookmark this site and check back for updates. |
| What if I require a certification not yet available on Hyperforce? | Some customers may require certifications not yet in their region. Contact your Salesforce Account Team if you are concerned about a missing certification. |

## Hyperforce Resilience Architecture

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3867e387">Common Questions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3867e390">Answers</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e387 ">What is the resilience model for Hyperforce?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d3867e390 ">
              <p>Each Hyperforce region is deployed across at least three separate locations
                called zones on Google Cloud and Availability Zones (AZs) on AWS. A system failure
                in one zone, such as power or network failure, does not affect other zones.
                Hyperforce uses standardized, automated processes to build and deploy a complete
                operating image — including infrastructure, operating system, applications, and
                configuration — defined as code. Disaster Recovery is built on this same
                well-validated process.</p>
              <p style="margin-bottom:0;">For further details, see the "Reliability, Backup, Business Continuity, and
                Disaster Recovery" section in the <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/hyperforce-security-privacy-and-architecture.pdf" target="_blank">Hyperforce Security, Privacy and Architecture
                  (SPARC)</a> document.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Additional Resources

[Hyperforce Data Residency](https://help.salesforce.com/s/articleView?id=xcloud.hf_data_residency.htm&release=264.0.0&type=5 "Learn where Hyperforce stores customer data, what local data storage means on Hyperforce, and the countries where Hyperforce is available.")

_Architecture Blog:_ [The Salesforce Platform - Transformed for Tomorrow](https://architect.salesforce.com/fundamentals/platform-transformation)