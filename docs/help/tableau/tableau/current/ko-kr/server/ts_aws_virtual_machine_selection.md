---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68a251b1d5b58b2232a55ed357b7bd1396ea1e6a457ad2c21f2361fe2b70455c
title: AWS 인스턴스 유형 및 크기 선택
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/ko-kr/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa442f120a6bc30e135468f864f58e50cbdc2e85885a22421b547477973f677a
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# AWS 인스턴스 유형 및 크기 선택

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

성공적인 Tableau Server 배포에 있어 작업 부하에 적합한 인스턴스를 선택하는 것이 중요한 요소입니다. 광범위한 Amazon EC2 인스턴스 유형에서 선택할 수 있습니다. 사용 가능한 인스턴스 유형 및 크기의 전체 목록을 보려면 AWS 웹 사이트에서 [Amazon EC2 인스턴스 유형](https://aws.amazon.com/ec2/instance-types/)을 참조하십시오.

64비트 Tableau Server에는 최소 4코어 CPU(AWS vCPU 8개에 해당) 및 64 GB RAM이 필요합니다. 하지만 단일 프로덕션 Amazon EC2 인스턴스의 경우 총 8개 CPU 코어(16개 AWS vCPU) 및 128GB RAM을 사용할 것을 강력하게 권장합니다.

M5, M4, C5, C4, R4 및 R4 인스턴스의 경우 AWS vCPU는 2개 스레드의 Intel Xeon 코어로 구성된 단일 하이퍼스레드입니다. 단순하게 생각하면 AWS vCPU는 물리적 코어 한 개의 절반에 해당합니다. 따라서 Amazon EC2 인스턴스 크기를 선택할 때 구매하거나 배포하려는 코어 수의 두 배를 선택해야 합니다. 예를 들어 Tableau Server 8개 코어 라이선스를 구매한 경우(또는 8개 코어가 보장하는 충분한 활성 사용자를 지원해야 하는 경우) 16개 vCPU가 있는 Amazon EC2 인스턴스 유형을 선택해야 합니다. 물리적 코어와 동일한 vCPU 수에 대한 자세한 내용은 AWS 웹 사이트에서 [Amazon EC2 및 RDS DB 인스턴스 유형별 물리적 코어](https://aws.amazon.com/ko/ec2/physicalcores/)를 참조하십시오.

Windows 운영 체제는 이 16개 vCPU를 8개 코어로 인식하므로 라이선스에 부정적인 영향을 미치지 않습니다.

## 개발, 테스트 및 프로덕션 환경을 위한 일반적인 인스턴스 유형 및 크기

- C5.4xlarge(개발 환경에만 적합함)
- m5.4xlarge(개발 또는 테스트환경에만 적합함)
- r5.4xlarge(개발, 테스트 또는 프로덕션 환경에 적합함)

**참고:** Amazon EC2 T2 인스턴스에 Tableau Server를 설치하는 것은 지원되지 않습니다.

Tableau Server에서 테스트를 마친 다양한 Amazon EC2 인스턴스 유형의 성능 비교에 대해서는 [Tableau at the Speed of EC2(EC2 속도의 Tableau)](https://www.tableau.com/ko-kr/learn/whitepapers/tableau-speed-of-aws-ec2)를 참조하십시오.

### 단일 프로덕션 인스턴스의 권장 사양

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>구성 요소/리소스</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16개 이상의 vCPU</p></td></tr><tr><td><p>운영 체제</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 ~ 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 ~ 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019(x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>참고:</strong> 2023.3.1 이전 버전에서 Windows Server 2022는 지원되지 <em>않습니다</em>. 2023년 4월부터 Windows 기반의 모든 2023.3.1 이전 Tableau Server 버전에 대한 설치 프로그램은 Windows 2022에서의 설치를 차단합니다.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/ko-kr/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>메모리</p></td><td colspan="10"><p>128GB 이상 RAM(vCPU당 4GB RAM)</p></td></tr><tr><td><p>저장소</p></td><td colspan="10"><p>2개 볼륨:</p><p>운영 체제용 30~50GiB 볼륨</p><p>Tableau Server용 100GiB 이상의 볼륨</p></td></tr><tr><td><p>저장소 유형</p></td><td colspan="10"><p>EBS 권장(SSD(gp2) 또는 프로비저닝되는 IOPS)</p></td></tr><tr><td><p>디스크 지연 시간</p></td><td colspan="10"><p>Windows의 <b>Avg. Transfer disk/sec</b> 성능 카운터로 측정 시 20ms보다 작거나 같아야 합니다.</p></td></tr></tbody></table>