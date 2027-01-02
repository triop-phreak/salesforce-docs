---
product: Hybrid Standalone Runtimes
---

# Hybrid Standalone Runtimes Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Hybrid Standalone Runtimes are Mule runtime engines that you host in an environment you control and
register with Anypoint Runtime Manager. This option provides the control and security of deployments
within your trust boundary, plus centralized management from Anypoint Platform.

A hybrid standalone instance is one running copy of that runtime. Runtime Manager lists the instance
as a server. Setup, management, deployment, and monitoring topics use **instance** for that running
copy.

Mule can run on a physical server, a virtual machine, or a third-party cloud service such as Amazon
Web Services (AWS) or Microsoft Azure.

## Key Benefits

- Infrastructure control  
  Deploy on your own servers or cloud instances while maintaining full control over network security
  and meeting data residency requirements.

- Centralized management  
  Leverage Anypoint Platform for centralized application deployment, real-time monitoring, and
  unified dashboards across all deployments.

- Scalability  
  Scale horizontally by adding more servers, creating server groups for load distribution, and
  implementing clusters for high availability.

- Compliance and security  
  Meet regulatory compliance requirements and integrate seamlessly with existing infrastructure and
  monitoring tools.

- Hybrid flexibility  
  Combine the control and security of on-premises deployments with the flexibility and management
  capabilities of cloud-based services.

## Architecture Overview

Hybrid Standalone architecture consists of:

- Mule runtime engine  
  Runs on your infrastructure to execute applications and integrations.

- Runtime Manager agent  
  Connects your Mule instances to Anypoint Platform management plane.

- Anypoint Platform  
  Provides cloud-based services for application lifecycle management and observability.

- Anypoint Runtime Manager  
  Delivers the central interface for deploying and managing your applications.

## Use Cases

Hybrid Standalone is ideal for:

- Enterprise integration requiring connectivity between on-premises systems and cloud services.

- Regulatory compliance scenarios that maintain data residency requirements, audit trails, and
  industry-specific regulations within specific geographic boundaries.

- High-performance applications with low-latency processing requirements, high-throughput data
  processing, and direct database access needs.

- Legacy system integration and modernization efforts that enable gradual migration to cloud-based
  services while maintaining existing network configurations.

- Custom performance optimization scenarios that provide full control over infrastructure, network
  security policies, and direct system access.

## Get Started

Follow these steps to set up and deploy your hybrid standalone infrastructure:

1.  Review requirements and limitations

2.  Set up your infrastructure

3.  Register servers with Runtime Manager

4.  Deploy applications

5.  Manage your infrastructure

6.  Monitor and maintain

### Review Requirements and Limitations

Before you begin, understand the hardware, software, and licensing requirements for hybrid
standalone deployments:

- Review hardware specifications, operating system compatibility, and JDK requirements.

- Understand core-based licensing and infrastructure scaling limits.

- Plan network configuration and firewall requirements.

See [Requirements and Limitations](hybrid-standalone-requirements-limitations) for complete details.

### Set Up Your Infrastructure

Install and configure Mule runtime engine on your servers:

- Download and install Mule runtime engine on your target servers.

- Configure Runtime Manager agent for communication with Anypoint Platform.

- Set up network connectivity and configure firewall rules for required ports and IP addresses.

See [Setting up Hybrid Standalone Instances](setting-hybrid-standalone) and
[Adding Ports, IPs, and Hostnames for Runtime Manager Agent](configure-ports-ips) for setup
instructions.

### Register Servers with Runtime Manager

Create and register your servers, server groups, or clusters in Runtime Manager:

- [Create individual servers](creating-servers) for development, testing, or dedicated application
  deployments.

- [Create server groups](creating-servers-groups) for load distribution across multiple servers.

- [Create clusters](creating-clusters) for high-availability deployments with automatic failover.

Review [Requirements and Limitations](hybrid-standalone-requirements-limitations) to understand
deployment and server scaling limits and plan your infrastructure within platform constraints.

### Deploy Applications

Deploy your Mule applications to registered servers, server groups, or clusters:

- Deploy applications through Runtime Manager console, API, or Maven plugin.

- Configure application properties, logging levels, and monitoring settings.

- Manage application lifecycle including updates and redeployments.

See [Deploying Mule Apps to Hybrid Standalone Instances](deploying-apps-hybrid-standalone) for
deployment workflows.

### Manage Your Infrastructure

Perform ongoing management of your hybrid standalone environment:

- [Manage servers](managing-servers), [server groups](managing-servers-groups), and
  [clusters](managing-clusters).

- [Manage deployed applications](managing-apps-hybrid-standalone) including
  [properties](managing-properties-hybrid) and [schedulers](managing-schedulers-hybrid).

- Apply updates, scale infrastructure, and perform maintenance operations.

See [Managing Hybrid Standalone Instances](managing-hybrid-standalone) for management operations.

### Monitor and Maintain

Set up monitoring and alerting for servers and applications:

- Configure
  [monitoring dashboards for servers, server groups, and clusters](monitoring-dashboards-hybrid).

- Set up [alerts for infrastructure health and performance](creating-alerts-hybrid).

- Monitor [application-specific metrics](monitoring-dashboards-hybrid-apps) and configure
  [application alerts](creating-alerts-hybrid-apps).

See [Monitoring Hybrid Standalone Instances](monitoring-hybrid-standalone) and
[Monitoring Mule Apps](monitoring-apps-hybrid-standalone) for monitoring guidance.

## See Also

- [Setting up Hybrid Standalone Instances](setting-hybrid-standalone)

- [Managing Hybrid Standalone Instances](managing-hybrid-standalone)

- [Deploying Mule Apps to Hybrid Standalone Instances](deploying-apps-hybrid-standalone)

- [Monitoring Hybrid Standalone Instances](monitoring-hybrid-standalone)
