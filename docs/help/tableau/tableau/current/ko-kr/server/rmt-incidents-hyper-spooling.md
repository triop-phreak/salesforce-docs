---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c691f38d337b850d3aba678e39d3cdd7fb7e83cb749ceb0564132ca7881b494e
title: Hyper 스풀링 인시던트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d3ab563167b4825446b1f73dd7d5c0c80e7456d0adcecfac222f04a1e1f9133
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Hyper 스풀링 인시던트

Hyper 쿼리가 디스크로 스풀링되면 _Hyper 스풀링_ 인시던트가 경고로 로깅됩니다. 일반적으로 이 인시던트는 가용 메모리가 부족해 Tableau Server 데이터 엔진 프로세스가 디스크 임시 쓰기를 통해 스풀링으로 전환될 때 발생합니다. 이 내용은 [Tableau Server 데이터 엔진](https://help.tableau.com/current/server/ko-kr/data_engine2_intro.htm) 항목의 메모리 사용량 섹션에 보다 자세히 설명되어 있습니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool 관리자 또는 **서버/환경 관리** 역할이 있는 Resource Monitoring Tool 사용자