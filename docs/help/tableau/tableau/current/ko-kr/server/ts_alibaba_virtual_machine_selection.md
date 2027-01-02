---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1e688e1478d978abcdb3b35c2a8a0af5f54aae735db703f847dcc86bb58c7a5
title: Alibaba ECS 인스턴스 유형 및 크기 선택
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/ko-kr/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9a54e065babaec2e46c14c7f419a373546a1e452f84a1b5008146a202fcabed
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Alibaba ECS 인스턴스 유형 및 크기 선택

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

Alibaba Cloud는 다양한 크기의 여러 인스턴스 유형을 제공합니다. 성공적인 Tableau Server 배포에 있어 작업 부하에 적합한 인스턴스를 선택하는 것이 중요한 요소입니다. 광범위한 인스턴스 중에서 선택할 수 있습니다. 사용 가능한 인스턴스 유형 및 크기의 전체 목록을 보려면 Alibaba 웹 사이트에서 [Instance type families](https://www.alibabacloud.com/help/doc-detail/25378.htm)(인스턴스 유형 패밀리)를 참조하십시오.

Tableau Server를 실행할 수 있는 인스턴스를 선택해야 합니다. 인스턴스는 Tableau Server 하드웨어 지침(최소 8코어 및 128GB RAM)을 충족해야 합니다.

64비트 Tableau Server에는 최소 4코어 CPU(Alibaba Cloud Elastic Compute Service(ECS) 인스턴스에서 vCPU 8개에 해당) 및 64GB RAM이 필요합니다. 하지만 단일 프로덕션 ECS 인스턴스의 경우 총 8개 CPU 코어(ECS 인스턴스에서 vCPU 16개에 해당) 및 128GB RAM을 사용할 것을 강력하게 권장합니다.

Windows 운영 체제는 이 16개 vCPU를 8개 코어로 인식하므로 라이선스에 부정적인 영향을 미치지 않습니다.

## 개발, 테스트 및 프로덕션 환경을 위한 일반적인 인스턴스 유형 및 크기

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**참고:** 일부 인스턴스 유형은 일부 지역에서 사용하지 못할 수 있습니다.

## 단일 프로덕션 인스턴스의 권장 사양

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>구성 요소/리소스</th><th colspan="10">Alibaba Cloud</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16개 이상의 vCPU</p></td></tr><tr><td><p>운영 체제</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 ~ 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 ~ 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019(x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>참고:</strong> 2023.3.1 이전 버전에서 Windows Server 2022는 지원되지 <em>않습니다</em>. 2023년 4월부터 Windows 기반의 모든 2023.3.1 이전 Tableau Server 버전에 대한 설치 프로그램은 Windows 2022에서의 설치를 차단합니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>메모리</p></td><td colspan="10"><p>128GB 이상 RAM(vCPU당 4GB RAM)</p></td></tr><tr><td><p>저장소</p></td><td colspan="10"><p>2개 볼륨:</p><p>운영 체제용 30~50GiB 볼륨</p><p>Tableau Server용 100GiB 이상의 볼륨</p></td></tr><tr><td><p>저장소 유형</p></td><td colspan="10"><p>SSD 클라우드 디스크</p><p>SSD 클라우드 디스크에 대한 자세한 내용은 Alibaba 웹 사이트에서 <a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">클라우드 디스크 및 공유 블록 저장소(영문)</a>를 참조하십시오.</p></td></tr><tr><td><p>디스크 지연 시간</p></td><td colspan="10"><p>Windows의 <b>Avg. Transfer disk/sec</b> 성능 카운터로 측정 시 20ms보다 작거나 같아야 합니다.</p><p>Alibaba Cloud의 디스크 지연 시간 및 해당 시간과 IOPS와의 관계에 대한 자세한 내용은 Alibaba 웹 사이트에서 <a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">저장소 매개 변수 및 성능 테스트(영문)</a>를 참조하십시오.</p></td></tr></tbody></table>