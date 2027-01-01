---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9746b278cdb17e6e7b235a1d60ba9d7af64fa46b0551c6ef1af1b50f965ecd90
title: Integrate with ERP Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_erp.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 280050cab2861623253e2bf13b49b701829214ca1de4e77ce7937fd55007764e
description: Integrate Point of Sale with various ERP systems to streamline operations and enhance data flow. Connecting Point of Sale with ERP systems such as NetSuite and SAP ensures seamless data exchange between your retail operations and back-end systems. This integration simplifies address verification and order management, and improves overall efficiency. With complete integration, you can automate processes, reduce errors, and gain a unified view of your business.
products:
  - Commerce
release: "264"
---
# Integrate with ERP Systems

Integrate Point of Sale with various ERP systems to streamline operations and enhance data flow. Connecting Point of Sale with ERP systems such as NetSuite and SAP ensures seamless data exchange between your retail operations and back-end systems. This integration simplifies address verification and order management, and improves overall efficiency. With complete integration, you can automate processes, reduce errors, and gain a unified view of your business.

- **[Configure SCAPI ERP Integration in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_scapi.htm&release=264.0.0&type=5)**  
    Integrate B2C Commerce with Point of Sale by using SCAPI to turn on customer data synchronization and unified commerce capabilities. Configure the ERP connection in the Point of Sale CMS with your B2C Commerce SCAPI credentials.
- **[Address Verification and Complete Integrations](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_addresses.htm&release=264.0.0&type=5)**  
    Point of Sale supports address verification and address completion through integrations with technology partners. Use partner integrations to ensure accurate address information.
- **[Afterpay Salesforce Commerce Integration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_afterpay.htm&release=264.0.0&type=5)**  
    Integrate Afterpay with Salesforce Commerce to offer customers a flexible payment option. By integrating Afterpay, retailers can provide a buy now, pay later option. This payment flexibility can lead to increased sales and customer satisfaction. Review the architecture and integration steps to enable Afterpay within Point of Sale.
- **[Integrate NetSuite ERP in CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite.htm&release=264.0.0&type=5)**  
    Enable order management by integrating your NetSuite ERP with Point of Sale CMS. Begin with an initial configuration on your NetSuite account. Then, complete the setup in the CMS.
- **[NetSuite Integration Guide](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_netsuite_guide.htm&release=264.0.0&type=5)**  
    Integrate your Point of Sale brand with NetSuite, streamlining data and workflows across platforms. Configuring both NetSuite and your content management system (CMS) ensures a seamless connection. This integration helps to maintain consistent branding and product information, and enables efficient order and inventory management. With connected systems, you reduce manual data entry and improve overall operational efficiency.
- **[SAP Integration Guidelines](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_sap_guidelines.htm&release=264.0.0&type=5)**  
    Integrate your POS with SAP ERP to manage products, inventory, and orders. SAP Financials data can be reconciled with POS. Link your SAP data to Point of Sale to align with your business requirements. Ensure that your customized SAP configuration works seamlessly with your POS system.
- **[Recommendations Integrations](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_recommendations.htm&release=264.0.0&type=5)**  
    Point of Sale supports product recommendations from technology partners to help you provide shoppers with the most relevant products. Point of Sale also supports size and fit recommendations from TrueFit, ensuring customers find the right fit every time.
- **[POS Access List–URLs and IP Address](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_pos_access_list.htm&release=264.0.0&type=5)**  
    To enable POS and cloud services to interact with external, third-party services, allowlist specific URLs and IP addresses within the merchant's firewall. Ensure necessary communication for Adyen Payments, Elavon Payments, and other connectors by allowlisting URLs configured on CMS and product or order systems. The in-store IT team handles store firewall and POS app URLs, while the corporate IT team manages backend outbound NAT gateway IPs for connectors.
- **[Integrate WineDirect](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_erp_winedirect.htm&release=264.0.0&type=5)**  
    Point of Sale supports WineDirect's clienteling service. Get details of the configuration set up required in the CMS and the WineDirect services supported by Point of Sale.
- **[Set Up Your System for Email Communications](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_email.htm&release=264.0.0&type=5)**  
    To send emails using Point of Sale, you must verify that you’re authorized to use an email address, domain, or both for each region where your stores operate. Point of Sale uses Amazon Simple Email Service (SES) to verify your email address and domain identities. You can manage identities in the CMS, view verification statuses, and take action as needed. Verify a domain if you send email from multiple email addresses or verify just one email address to send communications.