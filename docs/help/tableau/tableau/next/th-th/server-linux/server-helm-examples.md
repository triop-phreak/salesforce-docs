---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e0447da8141d5f29f0ddab55fab462983be50594a371c1707e5e8be8231d64d
title: ตัวอย่างแผนภูมิ Helm
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server-helm-examples.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server-helm-examples.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5946440a504e1cd6a0dc7ba67f470fbb443588e02113b78fc2badd53ef21a521
description: "สำคัญ: เอกสารนี้จัดทำขึ้นสำหรับผู้มีความรู้เกี่ยวกับ Helm และแผนภูมิ Helm และไม่ได้ยกตัวอย่างที่ละเอียดตามแบบแผน เอกสารได้รับการออกแบบมาสำหรับลูกค้าที่คุ้นเคยกับทั้ง Tableau Server และ Helm และแผนภูมิ Helm"
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แผนภูมิ Helm ของ Tableau Server - ตัวอย่าง

**สำคัญ**: เอกสารนี้จัดทำขึ้นสำหรับผู้มีความรู้เกี่ยวกับ Helm และแผนภูมิ Helm และไม่ได้ยกตัวอย่างที่ละเอียดตามแบบแผน เอกสารได้รับการออกแบบมาสำหรับลูกค้าที่คุ้นเคยกับทั้ง Tableau Server และ Helm และแผนภูมิ Helm

## บทนำ

เอกสารนี้แสดงตัวอย่างสำหรับการปรับใช้ Tableau Server โดยใช้แผนภูมิ Helm ในการกำหนดค่าและสถานการณ์ต่างๆ

## การดาวน์โหลดและการกระจายแผนภูมิ Helm

แผนภูมิ Helm จะถูกส่งมอบโดยเป็นส่วนหนึ่งของเครื่องมือการตั้งค่า Tableau Server in a Container (`tableau-server-container-setup-tool-<version>.tar.gz`) และสามารถดาวน์โหลดได้จากหน้า[การดาวน์โหลด Tableau Server](http://tableau.com/th-th/support/releases/server/latest)

หลังจากแยกข้อมูลแล้ว ไฟล์แผนภูมิ Helm ที่จำเป็นจะอยู่ในไดเรกทอรี `helm/tableau`

## ตัวอย่างที่ 1: โหนดเดียวที่มี NodePort

deploymentMode: "single"  
service:  
primary:  
type: NodePort  
secrets:  
licenseKey: "YOUR-LICENSE-KEY"

## ตัวอย่างที่ 2: หลายโหนดที่มี LoadBalancer (ตัวดำเนินการสามรายการ)

สำหรับการปรับใช้หลายโหนด ให้ใช้ `worker.replicaCount ≥ 1` โดยที่จำนวนคือจำนวนตัวดำเนินการ ตัวอย่างด้านล่างใช้ตัวดำเนินการสามรายการ

deploymentMode: "multinode"  
primary:  
  replicaCount: 1  
worker:  
  replicaCount: 3  
service:  
  primary:  
    type: LoadBalancer  
persistence:  
  bootstrap:  
    enabled: true  
    accessMode: ReadWriteMany  
secrets:  
  licenseKey: "YOUR-LICENSE-KEY"

### ตัวอย่างที่ 3: การใช้งานจริงด้วยข้อมูลขาเข้าและ TLS

deploymentMode: "single"  
ingress:  
  enabled: true  
  className: "nginx"  
  hosts:  
    - host: tableau.company.com  
      paths:  
        - path: /  
          pathType: Prefix  
  tls:  
    - secretName: tableau-tls  
      hosts:  
        - tableau.company.com  
service:  
  primary:  
    type: ClusterIP  
persistence:  
  storageClass: "fast-ssd"  
  size: 500Gi  
primary:  
  resources:  
    limits:  
      cpu: "8"  
      memory: "16Gi"  
    requests:  
      cpu: "4"  
      memory: "8Gi"

## แหล่งข้อมูลเพิ่มเติม

- [แผนภูมิ Helm ของ Tableau Server - ภาพรวม](https://help.tableau.com/v0.0/server-linux/th-th/server-in-container_helm-chart.htm)
- [แผนภูมิ Helm ของ Tableau Server - ข้อกำหนดเบื้องต้น](https://help.tableau.com/v0.0/server-linux/th-th/server-helm-prerequisites.htm)
- [แผนภูมิ Helm ของ Tableau Server - การปรับใช้](https://help.tableau.com/v0.0/server-linux/th-th/server-helm-deploy.htm)
- [แผนภูมิ Helm ของ Tableau Server - การแก้ปัญหา](https://help.tableau.com/v0.0/server-linux/th-th/server-helm-troubleshooting.htm)
- [แผนภูมิ Helm ของ Tableau Server - ตัวอย่าง](#)
- [เอกสารของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/)