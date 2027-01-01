---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d20eae214986750896aea1503780e80c7293b9918464187ef2d14f3df992fdbf
title: Salesforce Advanced Cross-Region Continuity - General Information and FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_acrc_general_info_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_acrc_general_info_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23ec5c174b42bb05e361fbe72a7ccbb4eaae8fa2290353c22bf5873db505e2d3
description: Learn what Salesforce Advanced Cross-Region Continuity (ACRC) is, how it protects your org from regional disasters, and where it's available.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Advanced Cross-Region Continuity - General Information and FAQ

Learn what Salesforce Advanced Cross-Region Continuity (ACRC) is, how it protects your org from regional disasters, and where it's available.

Salesforce Advanced Cross-Region Continuity (ACRC) is a premium Hyperforce offering designed for specific internal and external compliance needs. It builds on Hyperforce's inherent resilience, adding a layer of protection against extraordinary regional catastrophes.

ACRC keeps a continuously replicated copy of the Salesforce Core org data in a region that is geographically remote from the primary Hyperforce region. If a disaster occurs, this secondary region can be activated to run the business and later serve as the source for data replication back to the primary region. Some services are not yet supported by ACRC. For questions about any specific service, contact your account team.

ACRC isn't yet available on Hyperforce on GCP. Salesforce plans to add this product, subject to our [Safe Harbor](https://investor.salesforce.com/financials/safe-harbor/default.aspx) disclosures.

## Frequently Asked Questions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5107e54">Common Questions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5107e57">Answers</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">Is the native Hyperforce resiliency model sufficient for me?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">For the vast majority of customers, yes. Salesforce Hyperforce is engineered for
              stability and scalability, and features architecture that leverages the robust
              capabilities of Amazon Web Services (AWS) to ensure the availability and resilience
              of its services. Hyperforce infrastructure is deployed across multiple Availability
              Zones (AZs) to provide redundancy and prevent single points of failure. This design
              allows Hyperforce to maintain normal operations even when disruptions affect an AZ.
              For most customers, the inherent resiliency of Hyperforce with its 3AZ model is more
              than sufficient to ensure business continuity.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What is Salesforce Advanced Cross-Region Continuity?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Salesforce Advanced Cross-Region Continuity (ACRC) is a Hyperforce premium
              product that enables recovery from catastrophic regional disasters, such as
              earthquakes, climate events, or acts of war, when those events disable all
              availability zones (AZs) within a single Hyperforce region. Customers in highly
              regulated industries or in high-risk geographies might want this additional layer of
              protection.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">How does Salesforce Advanced Cross-Region Continuity work?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Salesforce Advanced Cross-Region Continuity continuously copies your customer
              data from its primary region to a geographically remote and operable secondary
              region. The remote copy can be used to run your business from the secondary region
              during a disaster, and to restore data to the primary region when it recovers.
              Salesforce Advanced Cross-Region Continuity minimizes downtime and ensures business
              continuity, so you can resume business operations after an incident.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">Where is Salesforce Advanced Cross-Region Continuity available?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">
              <p>Salesforce Advanced Cross-Region Continuity is available in the United States,
                India, Israel, Japan, the European Union, the United Kingdom &amp; Ireland, and the
                United Arab Emirates†. Salesforce is actively pursuing expansion into new regions,
                prioritized by customer demand.</p>
              <p style="margin-bottom:0;"><em>† Due to recent disruptions to <a href="https://health.aws.amazon.com/health/status" target="_blank">AWS infrastructure in the Middle East</a>, Hyperforce
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.hf_where_is_my_instance.htm&amp;release=264.0.0&amp;type=5" title="Learn how Salesforce hosts orgs on first-party and Hyperforce infrastructure, and find the countries, public cloud providers, and regions where Hyperforce instances are located.">ARE instances</a>
                  are currently located in the European Union. Salesforce Advanced Cross-Region
                  Continuity is provisioned in the EU for United Arab Emirates customers.</em></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">Who needs Salesforce Advanced Cross-Region Continuity?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Customers who require safeguards against unexpected service disruptions that
              affect an entire geographic area can benefit from Salesforce Advanced Cross-Region
              Continuity. This added layer of protection, beyond standard Hyperforce capabilities,
              enhances overall business resilience by ensuring critical services remain available
              even during extended regional outages.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">How is Salesforce Advanced Cross-Region Continuity different from Salesforce
              Backup?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Salesforce Backup protects data against everyday risks, such as accidental
              deletions or cyber attacks. Salesforce Advanced Cross-Region Continuity maintains
              full operational capabilities during severe regional disruptions. Together, they
              provide a comprehensive approach to data protection and business resilience.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">How much does Salesforce Advanced Cross-Region Continuity cost?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">For pricing information, please contact your account representative.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">Is Salesforce Advanced Cross-Region Continuity only available on
              Hyperforce?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Yes, this service is only available on Hyperforce. Hyperforce uses a modern
              resiliency and availability model that deploys our software across at least three
              simultaneously active, independent regional locations, called availability zones
              (AZs). This model provides better resiliency and faster recovery than our
              first-party site-switching model. However, our first-party data center pairs
              sometimes have greater geographic separation. Salesforce Advanced Cross-Region
              Continuity delivers the best of both models—the high availability of Hyperforce, and
              the peace of mind from a geographically remote backup.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">If I’m not yet on Hyperforce, can I buy Salesforce Advanced Cross-Region
              Continuity?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Yes, if you’re Hyperforce-eligible. Hyperforce-eligible customers who aren’t on
              Hyperforce are moved to Hyperforce within 90 days of purchase. Hyperforce-ineligible
              customers can’t buy Salesforce Advanced Cross-Region Continuity. Ask your account
              representative whether you’re eligible for Hyperforce.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What is a region?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">A Hyperforce region is a geographic area that contains multiple independent but
              interrelated data centers that deliver Salesforce services. A country can contain
              one or several Hyperforce regions.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What is an Availability Zone (AZ)?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">An availability zone (AZ) is a distinct, isolated, physical location, consisting
              of one or more data centers, that exists within a Hyperforce region and provides
              redundant and independent operations and storage. System failures in one AZ don’t
              affect other AZs. These systems are designed to deliver high availability and to
              recover from failure with minimal disruption. Hyperforce workloads and resources are
              distributed across at least three availability zones. The multi-AZ model provides
              better availability than first-party site switching.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What is RTO?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">RTO stands for Recovery Time Objective. RTO goals express the maximum expected
              time to restore normal operations after the provider declares a disaster.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What is RPO?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">RPO stands for Recovery Point Objective. RPO goals express the maximum expected
              amount of data loss after the provider declares a disaster.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What are the recovery time and recovery point objectives (RTO/RPO) for
              ACRC?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">The ACRC RTO/RPO targets are 12 and 4 hours. Salesforce is actively working to
              reduce RTO/RPO targets.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What types of scenarios could activate Salesforce Advanced Cross-Region
              Continuity?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">
              <p>Salesforce Advanced Cross-Region Continuity protects against prolonged
                region-wide infrastructure outages, such as those caused by natural disasters or
                acts of war. Examples include:</p>
              <ul>
                <li>Hurricanes</li>

                <li>Meteor strikes</li>

                <li>Nuclear attack</li>

                <li>Governmental coups</li>

                <li>Nation-state cyber terrorist attacks on critical infrastructure</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">Can I access my org during the disaster recovery operations?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">No, your org is unavailable during a disaster recovery event.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">Are my sandbox orgs protected by Salesforce Advanced Cross-Region
              Continuity?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Sandbox orgs aren’t covered by Salesforce Advanced Cross-Region Continuity.
              After the recovery event, you can trigger a new sandbox clone or refresh to create a
              sandbox org in the secondary region.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">How does Salesforce Advanced Cross-Region Continuity impact country-level data
              storage commitments?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Salesforce chooses the secondary region following industry best practices for
              resilience, availability, and performance. Where possible, the secondary region is
              kept within the same country. If there’s no secondary region available in the same
              country, Salesforce chooses country pairings in the same geographical grouping, such
              as AMER, APAC, or EMEA. The country pairs are selected to minimize possible regulatory
              or technical issues, such as Germany and France. When the primary and secondary
              regions are in different countries, data is stored in both countries. Before buying
              Salesforce Advanced Cross-Region Continuity, review your data residency
              requirements.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What services are covered by Salesforce Advanced Cross-Region
              Continuity?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">In general, services built on the Salesforce platform, such as the Sales and
              Service clouds, are covered by Salesforce Advanced Cross-Region Continuity. To ask
              about any specific service, contact your account team.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">How should I prepare for an ACRC region switch to the secondary region?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Find instructions in <a href="https://help.salesforce.com/s/articleView?id=xcloud.hf_acrc_region_switch.htm&amp;release=264.0.0&amp;type=5" title="Prepare your ACRC-enabled org for a region switch to the recovery region, and learn what to do after a region switch occurs.">Prepare for a Salesforce Advanced Cross-Region Continuity
                Region Switch</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e54 ">What happened to the Salesforce Out of Region Disaster Recovery
              product?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e57 ">Salesforce renamed Out of Region Disaster Recovery to Advanced Cross-Region
              Continuity to better express the advanced and additive nature of this
              product.</td>

          </tr>
        </tbody>
      </table>

## Technical FAQs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5107e323">Common Questions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5107e326">Answers</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">Does ACRC encrypt in-transit data during replication to the recovery
              region?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">Yes. All data stores are encrypted in transit during replication.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">Does ACRC use my Customer-Managed Key (CMK) for encryption?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">Yes. If you’ve configured <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_cmk_options.htm&amp;type=5&amp;language=en_US" target="_blank">Customer Managed Keys</a> for your org, your keys
              are used to encrypt your data during transit to the recovery region, and at-rest in
              both the primary and recovery regions.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">Does ACRC support Shield Database Encryption?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">Yes. If you’ve purchased and enabled <a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_set_up_database_encryption.htm&amp;type=5&amp;language=en_US" target="_blank">Salesforce Shield Database Encryption</a>, it’s
              used to encrypt your org in the recovery region identically to your org in the
              primary region.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">How does the data transit from the primary to the recovery region? Does it
              travel across the internet?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">
              <p>ACRC uses a combination of strategies depending on the data.</p>
              <ul>
                <li>S3 bucket replication moves the data entirely within Amazon’s privately owned
                  and managed global network infrastructure.</li>

                <li>A secure networking service connects private networks across different
                  regions.</li>

                <li>Keys are replicated through Ingress Gateway’s public endpoints through public
                  proxy.</li>

              </ul>
              <p style="margin-bottom:0;">Data is not replicated across the open internet.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">What encryption protocols and cipher suites does ACRC use for data
              in-transit?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">
              <p>ACRC uses a combination of strategies depending on the transmission type.</p>
              <ul>
                <li><strong>S3 bucket replication:</strong> AWS automatically enforces the highest mutually
                  supported TLS cipher suite, which is either TLS 1.2 or TLS 1.3.</li>

                <li><strong>Data store replication (specific use case):</strong> Transmission is encrypted
                  using Kerberos/SASL encryption.</li>

                <li><strong>Keys:</strong> The key material itself is wrapped and encrypted. The associated
                  metadata is protected by the TLS session, which uses HTTPS and is encrypted by
                  the TLS session key. TLS termination is also encrypted for this traffic.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">How is data stored in the recovery region? Is it accessible or
              modifiable?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">
              <p>Hyperforce delivers every infrastructure instance as immutable,
                infrastructure-as-code, ensuring predictable state and eliminating security and
                configuration drift. Your org in the recovery region is identical to the org in
                the primary region. After a region switch, accessibility is identical to the
                primary region.</p>
              <p style="margin-bottom:0;">Read more about <a href="https://architect.salesforce.com/docs/architect/fundamentals/guide/platform-transformation#3-hyperforce" target="_blank">Hyperforce Architecture</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">Can Salesforce employees access the data?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">The org in the recovery region is identical to the org in the primary region.
              All standard access rules and agreements apply.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">If we stop using ACRC, what happens to our data in the recovery region?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">When you discontinue ACRC, Salesforce migrates your org from the ACRC-enabled
              cell to a standard commercial cell. After your org is operating in the commercial
              cell, Salesforce deletes the primary and recovery orgs from the ACRC cells in the
              time frame and using protocols as set forth in the <a href="https://www.salesforce.com/company/legal/trust-and-compliance-documentation/" target="_blank">Documentation</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e323 ">Will I lose access to any services after the region switch?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d5107e326 ">
              <p>Possibly, depending upon which SKUs you use. ACRC supports our Core data stores:
                Salesforce Database (SDB), Fileforce (FFX), HBase, and Search. SKUs that use other
                data stores aren’t supported. Managed packages and 3rd-party apps are protected
                <em>only</em> if they use protected data stores. Contact your account team for a
                complete list of supported SKUs.
              </p>
              <p style="margin-bottom:0;">Any feature using High Volume Platform Events or Change Data Capture will lose up
                to 72 hours of the events that immediately preceded the disaster.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Additional Resources

[Prepare for a Salesforce Advanced Cross-Region Continuity Region Switch](https://help.salesforce.com/s/articleView?id=xcloud.hf_acrc_region_switch.htm&release=264.0.0&type=5 "Prepare your ACRC-enabled org for a region switch to the recovery region, and learn what to do after a region switch occurs.")