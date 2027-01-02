---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6755c9a04fc00b0574b5648ac3a2ceaadf4e00c8de67be65c1d82ea77440d215
title: 인바운드 비공개 연결의 비용 청구
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/online/private_connect_inbound_billing.md
canonical_url: https://help.tableau.com/v0.0/online/ko-kr/private_connect_inbound_billing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be9288846b62b483717a849acaf69792a53be6b36672ca11aa8b7e39883a0738
description: 비공개 연결 데이터 사용량은 비공개 연결을 통과하는 데이터 볼륨을 기준으로 측정 및 청구됩니다
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 인바운드 비공개 연결의 비용 청구

## 사용량 및 청구

비공개 연결 데이터 사용량은 비공개 연결을 통과하는 데이터 볼륨을 기준으로 측정 및 청구됩니다. AWS는 끝점 사용량 메트릭을 CloudWatch에 게시하여 VPC 끝점 전체에서 들어오고 나가는 트래픽 사용량을 추적합니다. Tableau는 이 집계된 트래픽을 기준으로 청구합니다.

사용량 또는 가격 책정에 대한 자세한 내용이나 환경에 비공개 연결을 추가하려는 경우 Tableau 계정 관리자에게 문의하십시오.