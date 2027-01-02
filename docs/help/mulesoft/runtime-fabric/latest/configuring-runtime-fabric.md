---
product: Runtime Fabric
version: 3.0
is-latest-version: true
---

# Configuring Runtime Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To configure Anypoint Runtime Fabric, review the following topics:

- [Associating Business Groups and Environments](associate-environments)  
  Associate a Runtime Fabric with one or more Anypoint Platform environments before deploying a Mule
  app or API proxy.

- [Configuring Runtime Fabric Using RTFCTL](install-rtfctl#configure-rtfctl)  
  Use `rtfctl apply`, `update`, and `wait` commands to configure Runtime Fabric.

- [Configuring Ingress](configure-ingress)  
  Customize ingress configurations using an ingress resource template.

- [Configuring Red Hat OpenShift Routes](configure-openshift-routes)  
  Configure Red Hat OpenShift Routes to create ingress endpoints for your Mule apps.

- [Configuring Persistence Gateway](persistence-gateway)  
  Use Persistence Gateway, which enables Mule apps deployed to a Mule runtime instance to store and
  share data across application replicas and restarts.

- [Configuring Proxies](manage-proxy-self)  
  Configure proxies when running and hosting Mule apps deployed to Runtime Fabric.

- [Configuring Horizontal Pod Autoscaling (HPA)](configure-horizontal-autoscaling)  
  Configure horizontal autoscaling of Mule app deployments by spinning up additional replicas or
  spinning down unneeded replicas in response to the CPU usage as a signal.
