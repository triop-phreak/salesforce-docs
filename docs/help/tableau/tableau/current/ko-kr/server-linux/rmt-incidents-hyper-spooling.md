---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 167a17430afebc181c1ee152de39f26fbb34b998ef983603a1d11c2240e0bc31
title: Hyper 스풀링 인시던트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00007b8204559fe2fce9cc606f976c271685c3413c86c26ca48a89bc3bd3a3a2
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Hyper 스풀링 인시던트

Hyper 쿼리가 디스크로 스풀링되면 _Hyper 스풀링_ 인시던트가 경고로 로깅됩니다. 일반적으로 이 인시던트는 가용 메모리가 부족해 Tableau Server 데이터 엔진 프로세스가 디스크 임시 쓰기를 통해 스풀링으로 전환될 때 발생합니다. 이 내용은 [Tableau Server 데이터 엔진](https://help.tableau.com/current/server-linux/ko-kr/data_engine2_intro.htm) 항목의 메모리 사용량 섹션에 보다 자세히 설명되어 있습니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool 관리자 또는 **서버/환경 관리** 역할이 있는 Resource Monitoring Tool 사용자