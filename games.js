// Original fictional scenarios, bilingual. Each row: question, options, correct index or effects, explanation.
const pair=s=>s.split('|');
const quiz=(s)=>s.trim().split('\n').map(line=>{let [q,a,b,c,k,why]=line.split('~');return {q:pair(q),o:[a,b,c].map(pair),k:+k,why:pair(why)}});
const sim=s=>s.trim().split('\n').map(line=>{let [q,a,b,c,x,y,z]=line.split('~');return {q:pair(q),o:[a,b,c].map(pair),effects:[x,y,z].map(v=>v.split(',').map(Number))}});
const games=[
{id:'detective',icon:'🔎',name:pair('办公室罗生门|The Office Detective'),kind:'quiz',tag:pair('线索推理|Mystery'),intro:pair('虚构案件：Atlas 项目周五未上线。调查记录，别急着找替罪羊。|Fictional case: Atlas missed Friday launch. Follow the evidence, not the blame.'),q:quiz(`周一记录：需求已批准，但附件标为 v2；周三测试用 v1。先查什么？|Monday approval says v2; Wednesday testing used v1. First check?~版本交接记录|Version handoff~谁最晚下班|Who worked latest~会议人数|Meeting size~0~版本不一致是可验证线索。|Version mismatch is verifiable.
周二 10:00 上传 v2，10:05 自动通知失败。谁知道更新？|Tuesday upload 10:00; alert failed 10:05. Who knew?~全组|Everyone~上传者，其他人未知|Uploader; others unknown~测试员必然知道|Tester certainly knew~1~上传不等于收到。|Upload is not receipt.
测试报告写着通过，页脚 v1。它证明什么？|Passing test report footer says v1. What does it prove?~v2 可上线|v2 is ready~系统无风险|No system risk~v1 的测试通过|v1 passed tests~2~证据范围有限。|Evidence has scope.
经理说已通知所有人，聊天记录只有一位收件人。如何处理？|Manager says everyone was told; chat shows one recipient. What now?~查其他通知渠道|Check other channels~认定经理撒谎|Declare a lie~删除记录|Delete record~0~缺失证据不等于故意。|Missing evidence is not intent.
周四风险单写着等待测试，状态却是绿色。最直接的问题？|Thursday risk log awaits testing, status green. Most direct issue?~配色|Color choice~状态与证据不一致|Status contradicts evidence~测试员太慢|Tester too slow~1~状态应反映实际准备度。|Status should reflect readiness.
上线前审批人只见到绿色状态。根因候选？|Approver saw only green status. Candidate cause?~审批人能力|Approver competence~办公室位置|Office location~信息未传递至决策者|Information did not reach approver~2~决策输入存在缺口。|Decision inputs were incomplete.
一封邮件说别担心，但没有确认测试。算证据吗？|Email says don’t worry, no test confirmation. Evidence?~不能证明测试完成|Not proof of testing~足够|Enough~证明失败|Proof of failure~0~安慰不等于验证。|Reassurance is not verification.
谁最适合确认 v2 是否通过？|Who can verify v2 passed?~发起会议的人|Meeting organizer~测试负责人及记录|Test owner and records~邮件抄送最多的人|Most copied person~1~找证据所有者。|Find the evidence owner.
发现通知失败后，哪项措施最有针对性？|After failed alert, which fix fits?~每天开两小时会|Two-hour daily meeting~更换所有成员|Replace everyone~版本确认与接收回执|Version acknowledgment gate~2~修复交接机制。|Repair the handoff.
最终报告最稳妥的结论？|Best final conclusion?~版本交接与状态验证存在缺口|Version handoff and status validation gaps~某人一定不负责|Someone is irresponsible~没有任何问题|Nothing went wrong~0~结论应由现有证据支持。|Conclusions follow evidence.`)},
{id:'calendar',icon:'📅',name:pair('拯救我的 Calendar|Calendar Tetris'),kind:'calendar',tag:pair('时间资源管理|Time management'),intro:pair('你有 8 小时。安排会议与专注工作，兼顾关系和交付。|You have 8 hours. Balance meetings, focus, relationships and delivery.'),stats:pair('剩余时间,交付,关系|Time left,Delivery,Trust'),start:[8,0,5],q:sim(`9点例会，无议题。|9 AM recurring meeting, no agenda.~参加一小时|Attend one hour~索要异步更新|Ask for async update~直接消失|Disappear~ -1,0,1~0,1,0~0,0,-2
关键客户有紧急问题。|A key client has an urgent issue.~立即处理|Handle now~委派并确认回报|Delegate with check-in~推到下周|Push to next week~-2,3,2~-1,2,1~0,-2,-2
同事发来 optional 邀请。|An optional invite arrives.~参加|Attend~询问是否需要你|Ask if needed~拒绝不解释|Decline silently~-1,0,1~0,1,0~0,0,-1
午前需要交报告。|Report due before lunch.~保护两小时|Block two hours~边开会边写|Multitask~延期|Delay~-2,4,0~-1,1,-1~0,-2,-1
团队新人求助。|New teammate needs help.~半小时指导|Coach briefly~发参考材料|Send reference~不回复|Ignore~-1,1,2~0,1,0~0,0,-2
老板邀请临时同步。|Boss requests a sync.~先问需要决定什么|Ask decision needed~无条件参加|Attend immediately~拒绝所有临时会|Reject all~-1,2,1~-2,1,1~0,0,-2
下午跨组会冲突。|Two cross-team meetings overlap.~委派一场|Delegate one~两场都参加一半|Split both~取消两场|Cancel both~-1,2,1~-2,0,0~0,-1,-1
需要复核一个风险。|A risk needs review.~留一小时核实|Reserve an hour~转给适当 owner|Route to owner~假设没事|Assume fine~-1,3,0~0,1,1~0,-3,0
周报还没发。|Weekly report is unsent.~发简短重点|Send concise highlights~制作精美幻灯片|Polish slides~不发|Skip~-1,2,1~-2,1,1~0,-1,0
最后一小时，明天有重要交付。|Final hour; major delivery tomorrow.~安排明日优先级|Plan tomorrow~再开一个无议题会|Join another agenda-less call~保留缓冲|Keep buffer~0,2,0~-1,0,1~0,1,1`)},
{id:'decode',icon:'✉️',name:pair('老板到底什么意思？|Read Between the Lines'),kind:'quiz',tag:pair('黑话解码|Language'),intro:pair('选择最合理的解读，而不是假装能读心。|Pick the most reasonable reading, not mind-reading.'),q:quiz(`Can you help me understand the rationale?~要求解释依据|Explain rationale~一定反对|Definitely opposed~已经批准|Already approved~0~先提供依据，再确认顾虑。|Give rationale, clarify concerns.
Let's take this offline.~必须取消项目|Cancel project~另找时间或渠道讨论|Discuss separately~下班再说|After work~1~通常意味着移出当前讨论。|Move out of current discussion.
Who else needs to be comfortable with this?~谁有空|Who is free~谁最友善|Who is friendly~还有哪些关键方需要认可|Which stakeholders need buy-in~2~关注决策与利益相关方。|Identify stakeholders.
This is a good start.~可能需要进一步完善|May need more work~已经全部完成|Fully finished~肯定不满意|Definitely unhappy~0~问清下一步标准。|Clarify the next standard.
Can we pressure-test the assumptions?~删除假设|Delete assumptions~检验假设的稳健性|Test robustness~给同事施压|Pressure coworkers~1~用反例和证据测试。|Test with counterexamples.
Let's not boil the ocean.~禁止跨组工作|Ban cross-team work~扩大所有范围|Expand scope~缩小范围，先做重点|Narrow scope and prioritize~2~控制范围。|Manage scope.
What would it take to get to green?~明确转绿的条件|Define conditions for green~直接改颜色|Change color~取消汇报|Cancel reporting~0~问行动、资源与时间。|Clarify actions, resources, timing.
I don't want us to surprise leadership.~隐藏坏消息|Hide bad news~提前通报重要风险|Flag important risks early~取消高层会议|Cancel leadership meeting~1~提前沟通而非隐瞒。|Communicate early, not conceal.
Is this a decision or an FYI?~让所有人投票|Make everyone vote~仅仅闲聊|Just chat~澄清此次沟通的目的|Clarify communication purpose~2~信息与决策需要不同准备。|Information and decisions need different preparation.
Let's revisit the sequencing.~重新考虑优先级和顺序|Reconsider ordering~全部推倒重来|Start from scratch~立即上线|Launch now~0~顺序调整不等于取消。|Resequencing is not cancellation.`)},
{id:'animal',icon:'🦊',name:pair('职场动物原型|Office Spirit Animal'),kind:'persona',tag:pair('趣味人格|Personality'),intro:pair('十个奇怪的小场景，找到你的办公室动物搭档。|Ten odd scenarios reveal your office animal archetype.'),types:[['🦉','猫头鹰','Owl'],['🦊','狐狸','Fox'],['🐕','牧羊犬','Shepherd'],['🐈','猫','Cat'],['🐙','章鱼','Octopus'],['🦫','海狸','Beaver']],q:sim(`公司送你一间空房。|You get an empty office.~图书馆|Library~秘密基地|Secret base~公共休息室|Common room~0,3~1,3~2,4
机器吐出一张空白纸。|A machine prints a blank sheet.~画地图|Draw a map~折纸|Fold it~写待办|Write a list~1,0~3,4~5,0
陌生人敲门求助。|A stranger asks for help.~一起找答案|Find answer together~给他一份工具|Give a tool~先问背景|Ask context~2,5~5,3~0,1
办公室下雪了。|It snows inside the office.~研究原因|Investigate~组织打雪仗|Organize snowball fight~找安静角落|Find quiet corner~0,4~2,1~3,0
你得到一把万能钥匙。|You get a universal key.~打开档案室|Open archive~打开工具间|Open workshop~打开天台|Open rooftop~0,1~5,4~3,2
同事送你一本书。|A colleague gives you a book.~读完做笔记|Read and annotate~分享给别人|Share it~拿来垫电脑|Use as laptop stand~0,5~2,4~3,1
一条神秘消息出现。|A mysterious message arrives.~寻找来源|Trace source~问谁也收到|Ask who got it~先完成工作|Finish work first~1,0~2,4~5,3
午餐可以变出任意物品。|Lunch can conjure an object.~罗盘|Compass~工具箱|Toolkit~一张吊床|Hammock~1,0~5,4~3,2
电梯通向未来。|Elevator goes to the future.~看新技术|See technology~看未来同事|Meet future coworkers~看自己在哪|See your own life~4,0~2,1~3,5
最后送你一个按钮。|You receive one last button.~自动修复|Auto-repair~暂停时间|Pause time~让所有人互相理解|Mutual understanding~5,4~3,0~2,1`)},
{id:'ceo',icon:'👑',name:pair('假如你当一天 CEO|CEO for a Day'),kind:'resource',tag:pair('经营模拟|Strategy'),intro:pair('虚构公司，三项资源起始为 10。每个选择有代价。|Fictional company, three resources start at 10. Every choice has trade-offs.'),stats:pair('现金,团队,客户|Cash,Team,Customers'),start:[10,10,10],q:sim(`预算减少。|Budget cut.~冻结招聘|Freeze hiring~削减低价值项目|Cut low-value projects~维持预算|Maintain spending~3,-2,0~2,1,-1~-3,1,1
核心员工想离开。|Key employee may leave.~加薪留人|Retention raise~调整工作范围|Adjust scope~接受离职|Accept departure~-2,3,0~-1,2,1~1,-3,-1
客户要求紧急功能。|Client requests urgent feature.~全力交付|Rush delivery~协商分阶段|Negotiate phases~拒绝|Decline~-3,-2,4~-1,0,2~1,1,-3
系统出现故障。|System failure.~投入修复|Fund repair~有限降级|Degrade gracefully~等待|Wait~-3,1,3~-1,0,1~1,-2,-4
董事会要求增长。|Board demands growth.~扩大营销|Expand marketing~专注留存|Focus on retention~削价促销|Discount heavily~-3,0,3~1,1,1~-2,-1,3
团队加班严重。|Team is overworked.~减少范围|Reduce scope~招临时支援|Hire temp support~继续加班|Keep overtime~1,3,-1~-3,3,1~1,-4,1
竞争对手推出新品。|Rival launches a product.~跟进所有功能|Copy all features~访谈客户|Interview customers~维持原计划|Stay course~-4,-1,2~-1,1,2~1,0,-1
发现低效流程。|Inefficient process found.~自动化投资|Invest in automation~小规模试点|Pilot~忽略|Ignore~-2,2,1~-1,1,1~0,-2,-1
重要供应商涨价。|Supplier raises price.~谈判长期合同|Negotiate contract~更换供应商|Switch supplier~接受涨价|Accept increase~2,0,0~1,-2,-1~-2,0,1
年末有额外利润。|Year-end surplus.~补充储备|Build reserves~奖励员工|Reward team~改善服务|Improve service~4,0,0~-2,4,1~-2,1,4`)},
{id:'eq',icon:'💬',name:pair('职场情商挑战|Corporate EQ Challenge'),kind:'resource',tag:pair('沟通模拟|Communication'),intro:pair('每个回应都会改变清晰度、信任与边界。没有万能话术。|Every response affects clarity, trust and boundaries. No universal script.'),stats:pair('清晰度,信任,边界|Clarity,Trust,Boundaries'),start:[8,8,8],q:sim(`同事当众把你的贡献说成自己的。|A colleague claims your work publicly.~补充事实和分工|Clarify contributions~私下沟通|Speak privately~当众指责|Accuse publicly~3,0,2~1,2,1~1,-3,2
老板给出不现实期限。|Boss gives unrealistic deadline.~提出范围取舍|Offer scope trade-off~答应再加班|Agree and work late~只说不可能|Say impossible~3,1,2~0,1,-3~1,-2,2
组员公开反对你。|Teammate disagrees publicly.~请解释依据|Ask for rationale~会后讨论|Discuss later~立刻压制|Shut it down~2,3,0~1,1,1~0,-3,1
两组互相甩锅。|Two teams blame each other.~列出事实与责任|Map facts and ownership~替双方做完|Do both jobs~站队|Pick a side~3,1,2~1,1,-3~0,-3,1
收到只有 Hi 的消息。|You receive only Hi.~问需要什么|Ask what they need~立即打电话|Call immediately~有空再回|Reply when free~1,1,1~0,1,-2~0,0,2
有人打断你的发言。|Someone interrupts you.~请让我说完|Ask to finish~稍后补充|Add later~提高音量|Raise voice~2,0,3~1,1,0~1,-3,1
老板批评你的汇报。|Boss criticizes your update.~问具体改进标准|Ask for specific standard~解释所有背景|Explain all context~不再发言|Stop speaking~3,2,1~1,-1,0~-2,-1,-2
同事私下分享传闻。|Colleague shares rumor.~区分事实与猜测|Separate facts and guesses~倾听但不转发|Listen, don't spread~转发给好友|Forward to friends~2,0,2~0,2,1~-2,-2,-1
别人要求接下额外任务。|Someone requests extra work.~说明现有优先级|Explain priorities~直接接受|Accept immediately~不解释拒绝|Decline without context~3,1,2~0,1,-3~0,-2,2
高层要求立即决定。|Executive asks for immediate decision.~明确依据与风险|State evidence and risks~提出短时核实|Request quick verification~猜一个答案|Guess~3,1,1~2,0,2~-3,-2,0`)},
{id:'escape',icon:'🔐',name:pair('逃离办公室|Escape the Office'),kind:'escape',tag:pair('限时解谜|Timed puzzles'),intro:pair('虚构密室，90秒破解十道逻辑题。错误会损失5秒；超时可继续练习。|Fictional escape room: solve ten puzzles in 90 seconds. Errors cost five seconds; practice continues after timeout.'),q:quiz(`门锁数字：2, 4, 8, 16, ?|Lock sequence: 2, 4, 8, 16, ?~24~30~32~2~每次翻倍。|Double each time.
三封邮件只有一封标为最终版：A写草稿，B写FINAL，C写旧版。|One final email: A draft, B FINAL, C old.~A~B~C~1~B 的标签符合。|B matches the label.
会议从4:15开始，45分钟后结束。|Meeting starts 4:15, lasts 45 minutes.~5:00~4:50~5:15~0~4:15 加45分钟。|Add 45 minutes.
字母锁：A,C,E,G, ?|Letter lock: A,C,E,G, ?~H~I~J~1~隔一个字母。|Skip one letter.
三人中只有 Mia 有钥匙，Mia 给了 Leo。现在谁有钥匙？|Only Mia had a key; she gave it to Leo. Who has it?~Mia~其他人|Someone else~Leo~2~钥匙已经转交。|Key was transferred.
密码是 3×7−2。|Code is 3×7−2.~19~17~21~0~21 减 2。|21 minus 2.
日历显示周一之后三天。|Calendar says three days after Monday.~周三|Wednesday~周四|Thursday~周五|Friday~1~周二、三、四。|Tuesday, Wednesday, Thursday.
红盒比蓝盒重，绿盒比红盒重。最重？|Red heavier than blue; green heavier than red. Heaviest?~蓝|Blue~红|Red~绿|Green~2~绿 > 红 > 蓝。|Green > red > blue.
镜像密码要求将 731 反序。|Mirror lock asks to reverse 731.~137~317~713~0~倒序。|Reverse order.
最后一道门：有 6 把钥匙，用了 4 把，剩几把？|Six keys, four used. How many left?~1~2~3~1~6−4=2。|6−4=2.`)},
{id:'salary',icon:'💼',name:pair('工资谈判游戏|The Salary Game'),kind:'salary',tag:pair('谈判模拟|Negotiation'),intro:pair('虚构 Offer：$100k，关系与灵活度均为10。数字只是游戏规则，不代表真实市场。|Fictional $100k offer, rapport and flexibility at 10. Game numbers are not market estimates.'),stats:pair('薪资($k),关系,灵活度|Salary ($k),Rapport,Flexibility'),start:[100,10,10],q:sim(`HR问你的期望。|HR asks expectations.~给有依据的区间|Give supported range~只报最低价|Give minimum~报极高数字|Give extreme figure~5,1,0~0,1,0~8,-3,-1
HR说预算有限。|HR says budget is limited.~问总包结构|Ask total comp~立即接受|Accept now~要求重新审批|Request review~2,2,2~0,1,-1~5,-1,-2
对方问为什么值得更多。|Why are you worth more?~举具体成果|Give concrete outcomes~说生活成本高|Cite living costs~拿虚构offer施压|Invent competing offer~4,2,0~1,0,0~3,-5,-2
基础薪资遇到上限。|Base hits a cap.~谈签字费|Discuss sign-on~只坚持base|Insist on base~换取额外假期|Trade for PTO~2,1,1~4,-2,-2~0,1,3
Hiring manager 支持你。|Hiring manager supports you.~请他说明岗位价值|Ask for role-value support~绕过HR施压|Bypass HR~不利用支持|Ignore support~4,2,0~3,-3,-1~0,0,1
HR要当天答复。|HR wants same-day decision.~请求合理考虑时间|Ask reasonable time~立即答应|Accept immediately~威胁离开|Threaten walkout~1,1,2~0,1,-2~3,-3,-2
岗位范围扩大。|Role scope expands.~重新讨论薪资|Revisit pay~要求明确title|Clarify title~不提变化|Ignore change~5,1,-1~1,1,2~0,0,-1
奖金规则不清楚。|Bonus terms unclear.~要求书面条款|Ask written terms~假设一定拿到|Assume payout~放弃奖金谈判|Drop bonus talk~1,2,2~0,0,-3~0,1,0
最终还有一次调整机会。|One final adjustment available.~提出单一优先项|State one priority~要求所有福利|Demand everything~接受当前方案|Accept current~3,1,0~6,-4,-3~0,2,0
签署前。|Before signing.~核对书面offer|Check written offer~口头接受即可|Verbal is enough~要求额外一次审查|Request another review~0,2,2~0,0,-2~1,-1,1`)},
{id:'power',icon:'♟️',name:pair('办公室权力地图|The Power Map'),kind:'quiz',tag:pair('关系推理|Network logic'),intro:pair('虚构组织：Ava管预算，Ben管技术，Chen管风险，Dina管交付。根据证据找对人。|Fictional org: Ava owns budget, Ben technology, Chen risk, Dina delivery. Route decisions using evidence.'),q:quiz(`新增预算谁批准？|Who approves extra budget?~Ava~Ben~Dina~0~Ava掌握预算。|Ava owns budget.
架构方案需要确认。|Architecture needs confirmation.~Dina~Ben~Ava~1~Ben负责技术。|Ben owns technology.
风险例外必须审查。|Risk exception needs review.~Ben~Dina~Chen~2~Chen负责风险审查。|Chen owns risk review.
发布日期需要调整。|Launch date needs adjustment.~Dina~Ava~Chen~0~Dina负责交付计划。|Dina owns delivery plan.
Ben说方案可行，但需要钱。下一位？|Ben confirms feasibility but needs funding. Next?~Chen~Ava~Dina~1~资金需要预算方确认。|Funding needs budget approval.
Ava批准资金，Chen发现重大风险。应该？|Ava funds it; Chen finds major risk. What next?~直接上线|Launch~忽略风险|Ignore risk~协调风险审查与上线条件|Align risk review and launch criteria~2~预算批准不代表风险通过。|Funding is not risk approval.
Dina说日期已定，但技术尚未验证。先找？|Dina sets date; tech unverified. First contact?~Ben~Ava~Chen~0~确认技术准备度。|Confirm technical readiness.
某人经常发通知，但没有审批权。其角色？|Someone sends updates but cannot approve. Role?~最终决策者|Final decision maker~信息协调者|Information coordinator~预算负责人|Budget owner~1~信息流和决策权不同。|Information and authority differ.
两位负责人意见冲突，规则不明。怎么办？|Two owners disagree; rules unclear. What now?~找最资深的人随意决定|Ask oldest person to decide~自己拍板|Decide alone~确认正式升级路径|Clarify escalation path~2~先确认决策权限。|Clarify decision rights.
准备高层汇报的最佳结构？|Best executive update structure?~决策事项、选项、owner、期限|Decision, options, owner, deadline~所有会议记录|All meeting notes~只报绿灯|Only green status~0~让决策者看到行动路径。|Show the action path.`)},
{id:'battery',icon:'🔋',name:pair('打工人电量测试|Social Battery'),kind:'resource',tag:pair('日常模拟|Daily simulation'),intro:pair('选择你想怎么度过一天。游戏电量不是心理评估。|Choose how to spend your day. Game battery is not a psychological assessment.'),stats:pair('电量,连接感,专注|Energy,Connection,Focus'),start:[12,5,5],q:sim(`通勤路上。|On the commute.~听音乐|Listen to music~与同事聊天|Chat with coworker~查邮件|Check email~2,0,1~-1,2,0~-2,0,1
抵达办公室。|Arrive at office.~喝咖啡独处|Coffee alone~打招呼|Say hello~直接开始|Start working~2,0,1~0,2,0~0,0,2
上午有大组会。|Large meeting.~主动发言|Speak up~专注听|Listen~会后发想法|Send thoughts later~-2,2,0~-1,0,1~0,1,2
同事邀请午餐。|Lunch invitation.~一起吃|Join~短暂参加|Join briefly~独自吃|Eat alone~-2,3,0~0,2,0~2,0,1
收到突发任务。|Unexpected task.~分步骤处理|Break into steps~找同伴讨论|Discuss together~先休息五分钟|Pause briefly~-1,0,3~-1,2,1~2,0,0
下午有空档。|Afternoon gap.~散步|Walk~深度工作|Deep work~社交|Socialize~3,0,0~-1,0,3~-1,3,0
团队有庆祝活动。|Team celebration.~全程参与|Stay throughout~露个面|Drop by~发祝福|Send congratulations~-3,4,0~-1,2,0~1,1,0
有人需要帮助。|Someone needs help.~一起解决|Solve together~约明天|Schedule tomorrow~分享资料|Share resources~-2,3,1~1,0,1~0,1,2
下班前收到新消息。|New message before leaving.~立即回答|Reply now~设置明天提醒|Set tomorrow reminder~先确认紧急性|Check urgency~-2,1,0~1,0,1~0,1,1
回家后。|After work.~安静充电|Quiet recharge~和朋友联系|Contact friends~做喜欢的项目|Personal project~3,0,1~0,3,0~1,0,3`)},
{id:'interview',icon:'🎙️',name:pair('你能通过这场面试吗？|The Interview Room'),kind:'resource',tag:pair('面试模拟|Interview'),intro:pair('虚构岗位面试，关注证据、表达和岗位匹配。|Fictional interview: evidence, communication and role fit.'),stats:pair('证据,表达,匹配|Evidence,Clarity,Fit'),start:[5,5,5],q:sim(`介绍一下你自己。|Tell me about yourself.~概括相关经验|Summarize relevant experience~讲全部履历|Recite full resume~只谈兴趣|Only hobbies~2,3,2~2,-1,0~0,1,-1
为什么想加入？|Why this company?~连接岗位与目标|Connect role and goals~只谈薪资|Only salary~泛泛称赞|Generic praise~1,2,3~0,1,0~0,0,-1
描述一次冲突。|Describe a conflict.~说明事实行动结果|Facts, action, outcome~批评同事|Blame coworker~说从无冲突|Claim none~3,2,1~0,-2,-1~-2,0,-1
你的弱点？|Your weakness?~真实改进例子|Real improvement example~完美主义模板|Perfectionism cliché~否认弱点|Deny weakness~2,2,2~0,1,0~-1,-1,-2
项目没成功怎么办？|Tell me about failure.~说明学到什么|Explain learning~解释全是外因|Only external causes~不回答|Avoid question~3,2,1~1,-2,0~-2,-1,-1
面试官质疑你的数据。|Interviewer challenges a metric.~解释来源与局限|Explain source and limits~坚持不解释|Insist without explanation~编造细节|Invent details~3,2,1~0,-2,0~-4,-2,-2
遇到不熟悉的领域。|Unfamiliar domain.~说学习路径|Describe learning plan~假装熟悉|Pretend expertise~说无法做|Say cannot do~2,2,2~-3,0,-2~0,-1,-2
如何安排优先级？|How do you prioritize?~风险、影响、依赖|Risk, impact, dependencies~先做容易的|Easy tasks first~全部同时|Everything at once~2,2,2~0,0,-1~0,-2,-1
你有什么问题？|Questions for us?~问成功标准与团队|Ask success criteria and team~问假期安排|Ask PTO~没有问题|No questions~1,2,3~0,1,0~0,-1,-1
结束前补充什么？|Anything to add?~总结最相关价值|Summarize relevant value~重复所有答案|Repeat everything~简单致谢|Thank them~2,2,2~1,-2,0~0,2,0`)},
{id:'ai',icon:'🤖',name:pair('AI 还是同事写的？|Human or AI?'),kind:'quiz',tag:pair('编辑挑战|Editing challenge'),intro:pair('文字风格不能可靠识别作者。本游戏改为判断哪段最适合真实职场沟通。|Style cannot reliably identify authorship. This game tests which wording best fits workplace communication.'),q:quiz(`催周报：哪句最清楚？|Reminder: which is clearest?~Please send the report by 3 PM today.~Kindly facilitate timely alignment.~Just checking in on things.~0~明确交付物与期限。|Clear deliverable and deadline.
汇报延期：哪句最有用？|Delay update: most useful?~There are various challenges.~Testing is delayed two days; revised target is Friday.~We remain committed to excellence.~1~给出具体影响。|State concrete impact.
请求决策：选一句。|Decision request: choose one.~Thoughts?~Let's align further.~Approve option B by Tuesday to keep launch on track.~2~提出决策与时间。|Specify decision and timing.
回复收到文件。|Acknowledge file receipt.~Thanks, I received it and will review by noon.~I acknowledge the transmission of the deliverable.~Okay maybe.~0~自然且给出下一步。|Natural with next step.
指出错误。|Flag an error.~This is completely wrong.~The total excludes March; can we update the calculation?~There may be potential opportunities.~1~指出具体问题。|Identify specific issue.
总结会议。|Summarize a meeting.~Great conversation with synergy.~Meeting took 45 minutes.~We agreed to pilot in May; Lee owns the plan.~2~结果、owner、时间。|Outcome, owner, timing.
拒绝会议。|Decline a meeting.~I have a deadline then; can you send the decision notes?~I am disinclined to participate.~No.~0~提供背景和替代方案。|Context and alternative.
问项目状态。|Ask project status.~Any update on everything?~Is testing on track for Thursday? Any blockers?~Kindly provide a holistic overview.~1~针对性问题。|Targeted questions.
给高层风险提醒。|Flag risk to executives.~We have risks.~Everything is fine for now.~Data validation is incomplete; launch may slip one week.~2~事实与影响。|Fact and impact.
写感谢。|Say thanks.~Thanks for finding the duplicate records before launch.~Your invaluable contributions are truly appreciated.~Thanks for stuff.~0~具体贡献更有意义。|Specific contribution matters.`)}];

/* Choice-led scenarios */
const story=(id,intro,types,rows,tag)=>{const x=games.find(g=>g.id===id);Object.assign(x,{kind:'style',intro:pair(intro),types:types.map(pair),q:rows.trim().split('\n').map(line=>{const [q,a,b,c]=line.split('~');return {q:pair(q),o:[a,b,c].map(pair),weights:[0,1,2]}}),tag:pair(tag)});};
story('ai','十条虚构职场消息，猜它更像 AI、真人同事，还是人机合作。没有标准答案，最后揭晓你的文字直觉。|Ten fictional office messages. Guess AI, human coworker, or collaboration. No answer key.',[
'AI 雷达全开|AI Radar On|你容易联想到AI写作，但文字风格不能证明作者身份。|You often suspect AI authorship, but style is not proof.',
'真人直觉派|Human Instinct|你更倾向相信同事的个人表达，但AI也能模拟口语与细节。|You lean toward human authorship, though AI can imitate casual details.',
'人机混合派|Collaboration Detective|你为人机合作和不确定性保留空间。|You leave room for mixed workflows and uncertainty.'
],`周一9:03，Teams消息：“Happy Monday! Let's align on our key priorities and drive meaningful outcomes this week.”|Monday 9:03, Teams: “Happy Monday! Let's align on our key priorities and drive meaningful outcomes this week.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
9:20，老板转发：“Can you take a look at this before noon? thx”|9:20, boss forwards: “Can you take a look at this before noon? thx”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
10点，项目更新：“Testing is complete for 3 of 5 files. The remaining two are blocked by missing access.”|10 AM update: “Testing is complete for 3 of 5 files. The remaining two are blocked by missing access.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
11点，会议纪要：“Key takeaways: alignment, ownership, and execution. Next steps will be shared shortly.”|11 AM notes: “Key takeaways: alignment, ownership, and execution. Next steps will be shared shortly.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
午餐时：“Sorry just saw this. I was on back-to-back calls.”|Lunch reply: “Sorry just saw this. I was on back-to-back calls.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
下午1点：“I appreciate your thoughtful feedback. I will incorporate it into the revised deliverable.”|1 PM: “I appreciate your thoughtful feedback. I will incorporate it into the revised deliverable.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
2点，风险提醒：“Small flag: the June numbers don't tie to the source. I’m checking with Finance.”|2 PM risk flag: “Small flag: the June numbers don't tie to the source. I’m checking with Finance.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
3点，会议邀请：“This discussion will foster cross-functional collaboration and enable informed decision-making.”|3 PM invite: “This discussion will foster cross-functional collaboration and enable informed decision-making.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
4点：“Could we move this to Thursday? Wednesday is getting a little ridiculous.”|4 PM: “Could we move this to Thursday? Wednesday is getting a little ridiculous.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure
5点：“Thanks, everyone. Mia owns the draft, I’ll review it Tuesday, and we'll decide Friday.”|5 PM: “Thanks, everyone. Mia owns the draft, I’ll review it Tuesday, and we'll decide Friday.”~AI 写的|AI~同事写的|Human~人机合作或不确定|Mixed or unsure`,'文字直觉|Writing instincts');
story('escape','周五4:45，准备关电脑，却遇到十个办公室小插曲。看看你怎样下班。|Friday 4:45. Ten office surprises stand between you and the weekend.',[
'准点消失大师|On-time Escape Artist|你倾向保护自己的下班边界。|You protect your evening boundaries.',
'温柔收尾派|Graceful Closer|你倾向兼顾关系与交接。|You balance relationships and handoffs.',
'最后一刻救火队|Last-minute Firefighter|你倾向处理遗留问题，周五可能更长。|You tackle loose ends, even if Friday runs long.'
],`4:45，电脑刚要合上，Teams弹出 Quick call?|4:45: Teams says Quick call?~问能否周一聊|Ask if Monday works~问具体议题|Ask for the topic~马上加入|Join immediately
对方说只是想确认周报。|They only want to confirm the weekly report.~发链接|Send link~简短解释|Brief explanation~一起过文件|Review together
4:50，老板转来没有正文的邮件。|4:50: Boss forwards an email with no message.~周一再看|Read Monday~确认是否紧急|Check urgency~研究邮件链|Investigate thread
同事邀请你参加5点optional会。|A coworker invites you to a 5 PM optional call.~拒绝|Decline~请人分享结论|Ask for notes~参加|Join
你想起周一交付还有一项没完成。|One Monday deliverable remains unfinished.~安排周一时间|Block Monday time~提醒相关人|Send a heads-up~今晚做完|Finish tonight
电梯门快关了，手机响了。|Elevator doors are closing. Phone rings.~让它响|Let it ring~查看是否紧急|Check urgency~接起来|Answer
出了楼，同事问能否帮忙改一页PPT。|Outside, someone asks for help with a slide.~下周再说|Defer~给一句建议|Offer one tip~打开电脑|Open laptop
车站里想起没设周一提醒。|At the station you remember a missing Monday reminder.~相信记忆|Trust memory~加提醒|Set reminder~检查所有待办|Review all tasks
到家收到一条FYI。|At home you receive an FYI.~关闭通知|Mute notifications~扫一眼|Glance~回复跟进|Reply and follow up
周五最后的仪式是？|Your final Friday ritual?~切换生活模式|Switch to life mode~写一句总结|Write one wrap-up line~准备下周|Prepare next week`,'下班剧情|Friday adventure');
story('detective','Atlas项目突然叫停。你负责调查，选择自己的调查路径。|Atlas launch is halted. Choose your investigative approach.',[
'证据猎人|Evidence Hunter|你倾向用可验证事实还原事件。|You reconstruct events through evidence.',
'人心侦探|People Detective|你倾向理解不同角色的动机和信息差。|You explore perspectives and incentives.',
'系统修复师|Systems Fixer|你倾向寻找流程断点与改进机会。|You seek process failures and repairs.'
],`收到叫停通知，先打开哪份文件？|The launch is halted. Which file first?~测试报告|Test report~团队群聊|Team chat~流程图|Process map
发现测试用的是旧版本，接下来？|Testing used an old version. Next?~追查版本记录|Trace versions~约测试负责人|Talk to test lead~检查交接机制|Inspect handoffs
经理说通知了所有人，但群里无人回应。|Manager says everyone was notified, but nobody replied.~查送达记录|Check delivery logs~问收件人|Ask recipients~检查确认机制|Inspect acknowledgements
风险单依然是绿色。|Risk log remains green.~对照更新时间|Compare timestamps~了解谁不愿改状态|Explore reluctance~复核状态定义|Review status rules
老板要初步结论。|Boss wants preliminary findings.~已确认事实|Verified facts~各方说法|Competing accounts~流程断点|Process gaps
同事私下说自己早就提醒过。|A coworker says they warned everyone.~索取原始记录|Request records~了解为何没升级|Explore hesitation~检查升级渠道|Review escalation
审批人只见过绿色汇报。|Approver saw only a green report.~找遗漏证据|Find missing evidence~了解当时判断|Understand reasoning~重设审批输入|Redesign inputs
大家开始担心被追责。|People begin to fear blame.~区分事实和推测|Separate facts from guesses~听各方补充|Hear perspectives~聚焦机制修复|Focus on repair
只能优先改一项。|Prioritize one improvement.~版本追溯|Version traceability~跨组沟通|Cross-team communication~上线门槛|Release gates
给最终报告选标题。|Choose the final report title.~事件时间线|Timeline~我们各自看见什么|What each team saw~下一次如何不重演|Preventing a repeat`,'调查风格|Investigation style');
story('decode','从项目启动到最终汇报，看看你怎样理解老板的弦外之音。|Follow a project from kickoff to final update and discover your communication style.',[
'直球澄清派|Direct Clarifier|你倾向明确问题与决定。|You seek explicit questions and decisions.',
'关系读图派|Context Reader|你倾向关注语境与隐含顾虑。|You pay attention to context and concerns.',
'行动翻译派|Action Translator|你倾向把反馈变成下一步行动。|You translate feedback into actions.'
],`启动会：This is a good start.|Kickoff: This is a good start.~问哪里还不够|Ask what is missing~观察老板关注谁|Notice whose views matter~提出下一版计划|Propose next draft
第二版：Can you help me understand the rationale?|Draft two: Can you help me understand the rationale?~确认哪项假设|Clarify assumption~了解背后顾虑|Explore concern~准备依据和选项|Prepare evidence
讨论热起来：Let's take this offline.|Debate: Let's take this offline.~确认需要什么决定|Clarify decision~私下了解意见|Explore views privately~约后续时间|Schedule follow-up
会后：Who else needs to be comfortable?|Afterward: Who else needs to be comfortable?~确认决定权|Clarify authority~画关系图|Map stakeholders~安排逐个对齐|Plan alignment
下一次汇报：Let's not boil the ocean.|Next update: Let's not boil the ocean.~问范围边界|Ask scope boundaries~理解资源压力|Explore constraints~缩小交付范围|Narrow deliverable
发现风险：I don't want us to surprise leadership.|Risk: I don't want us to surprise leadership.~确认升级时机|Clarify escalation~了解高层关心什么|Explore leadership concerns~准备风险预警|Draft risk alert
状态变黄：What would it take to get to green?|Amber status: What would it take to get to green?~明确绿灯标准|Clarify criteria~了解团队顾虑|Explore team constraints~列资源与时间|List resources and dates
临近截止：Let's revisit the sequencing.|Near deadline: Let's revisit the sequencing.~确认优先级|Clarify priorities~了解新压力|Explore pressures~提出两套时间表|Offer schedules
高层会上：Is this a decision or an FYI?|Executive meeting: Is this a decision or an FYI?~明确待决事项|State decision~判断谁未对齐|Identify concerns~给出下一步|Offer actions
散会后老板只回了Thanks。|Afterward the boss replies only Thanks.~确认是否有待办|Clarify open items~不急着解读|Avoid overreading~记录决定继续推进|Record and proceed`,'沟通风格|Communication style');
story('power','你刚加入新团队，需要推动跨部门项目。组织图只是第一条线索。|You join a new team and must drive a cross-functional project.',[
'正式授权派|Mandate Mapper|你倾向确认职责与决策边界。|You clarify mandates and boundaries.',
'非正式网络派|Network Navigator|你倾向通过关系发现真实影响力。|You find influence through relationships.',
'交付联盟派|Coalition Builder|你倾向通过共同目标建立联盟。|You build alliances around outcomes.'
],`第一天经理给你组织图。|Day one: manager shares an org chart.~标出审批人|Mark approval owners~约老同事|Meet experienced colleague~找关键交付|Identify deliverables
Ava管预算，Ben管技术，Chen管风险，Dina管交付。先找谁？|Ava owns budget, Ben tech, Chen risk, Dina delivery. Who first?~Ava确认授权|Ava for mandate~Ben了解影响力|Ben for influence~Dina了解依赖|Dina for dependencies
会上都点头，散会没人行动。|Everyone nods but nobody acts.~明确决定人|Clarify owner~私下问顾虑|Ask privately~发行动清单|Send action list
没有头衔的同事总被人咨询。|A colleague without a title is consulted by everyone.~确认正式职责|Clarify role~约咖啡|Invite for coffee~邀请参与试点|Invite to pilot
预算批准，技术组没行动。|Funding approved; tech has not moved.~确认责任|Clarify accountability~了解技术组压力|Explore pressures~提出小试点|Propose pilot
Chen提出风险异议。|Chen raises a risk concern.~确认风险接受权限|Clarify acceptance authority~了解底线|Understand red line~提出缓解方案|Offer mitigation
Dina说日期不能改。|Dina says date cannot change.~确认谁能改|Clarify authority~了解背后承诺|Explore commitments~调整交付范围|Adjust scope
高层突然要求汇报。|Leadership requests an update.~说明待决事项|State decisions~说明各方立场|Explain perspectives~呈现可行路径|Present paths
有人建议绕过负责人。|Someone suggests bypassing an owner.~确认授权|Confirm authorization~了解关系卡点|Explore friction~组织共同讨论|Invite joint discussion
项目推进，你最想留下什么？|Project moves forward. What legacy?~清晰决策地图|Decision map~可靠关系网|Trusted network~可复用协作模式|Repeatable collaboration`,'影响力风格|Influence style');

/* Animal deluxe: twelve archetypes, balanced primary choices. */
const animalProfiles=[["🦉","猫头鹰","Owl","别人问你怎么看，你已经查完了三年的历史记录。","When asked for your view, you've already checked three years of records.","洞察与逻辑","Insight and logic","过度分析","Overanalysis",5,4],["🦊","狐狸","Fox","会议还没开始，你已经知道谁会反对。","Before the meeting begins, you already know who might object.","策略与预判","Strategy and foresight","把简单问题想复杂","Overcomplicating simple issues",2,6],["🐕","牧羊犬","Shepherd","你没有负责整个项目，但整个项目都在找你。","You don't own the whole project, but the whole project comes to you.","协调与信任","Coordination and trust","替别人背太多活","Taking on too much for others",3,10],["🐈","猫","Cat","Optional 就是 Optional，你对英文的理解非常准确。","Optional means optional. Your English is impeccable.","独立与边界","Autonomy and boundaries","贡献不容易被看见","Invisible contributions",0,4],["🐙","章鱼","Octopus","八只手同时开工，第九只手正在拒绝会议。","Eight arms are working; the ninth is declining a meeting.","适应与整合","Adaptability and integration","同时开太多线程","Too many parallel threads",5,3],["🦫","海狸","Beaver","大家还在讨论流程，你已经把工具做出来了。","Everyone is discussing the process; you've already built the tool.","执行与建造","Execution and building","默默承担返工","Quietly absorbing rework",0,4],["🦁","狮子","Lion","所有人看向你时，你会先把决定说出来。","When everyone looks at you, you make the decision.","担当与方向感","Ownership and direction","太快替别人做决定","Deciding too quickly for others",1,7],["🐢","乌龟","Turtle","别人的项目改了三次方向，你的还在稳稳推进。","Others changed direction three times; yours keeps moving.","耐心与稳定","Patience and consistency","等待太久才行动","Waiting too long to act",6,4],["🦝","浣熊","Raccoon","别人眼里的废弃文件，在你眼里是半成品资源。","Someone else's discarded file is your reusable resource.","创意与变通","Creativity and resourcefulness","容易偏离主线","Getting sidetracked",5,7],["🐬","海豚","Dolphin","你能让一个尴尬的会议重新开始说人话。","You get an awkward meeting talking like humans again.","沟通与共情","Communication and empathy","太在意气氛","Overprotecting the mood",2,3],["🦔","刺猬","Hedgehog","你不主动扎人，但请不要随便往你身上加任务。","You don't prick people unprovoked. Please don't pile on tasks.","风险意识与保护边界","Risk awareness and boundaries","防御过早","Getting defensive too early",9,6],["🐦","候鸟","Migratory Bird","大家在争论座位，你已经在看下一站的地图。","While others debate seating, you're mapping the next destination.","探索与远见","Exploration and vision","太早失去兴趣","Losing interest too early",7,5]];
Object.assign(games.find(x=>x.id==='animal'),{kind:'animal-deluxe',intro:pair('12个奇妙场景，12种动物结局。凭直觉选择，没有标准答案。|12 whimsical scenarios, 12 animal archetypes. Follow your instincts, no right answers.'),q:[["公司给你一个神秘信封，里面是一张空白门禁卡。你去哪？|A mysterious envelope contains a blank access card. Where do you go?","档案室|Archive","无人占用的窗边座位|Empty window seat","还没开放的实验室|Unopened lab","顶楼看城市|Rooftop view","0,3,8,11"],["电梯突然停在不存在的楼层。门打开了，你先做什么？|The elevator stops at a nonexistent floor. First move?","找楼层地图|Find the map","试试门边的按钮|Try the buttons","问同行的人看到了什么|Ask fellow passengers","站在门口确认安全|Check safety from the doorway","1,4,9,10"],["茶水间出现一台免费机器，每人只能选一种功能。|A free machine appears in the break room. Pick one function.","自动完成重复工作|Automate repetitive work","让所有人听懂彼此|Help everyone understand each other","让一天多出一小时|Add an hour to the day","替你在混乱时做决定|Make decisions in chaos","5,2,7,6"],["你获得一张可以寄给未来自己的明信片。写什么？|Write a postcard to your future self.","别忘了那些有趣的岔路|Remember the interesting detours","把自己的时间留给自己|Keep your time yours","把承诺兑现|Keep your promises","继续寻找下一片天空|Find the next horizon","8,3,7,11"],["办公室变成一座小岛，你可以带一个物品。|The office becomes an island. Bring one item.","一本百科全书|An encyclopedia","一套多功能工具|A multitool","一台无线电|A radio","一个结实的帐篷|A sturdy tent","0,4,9,10"],["陌生同事留下一个没完成的模型，下午就要展示。|A stranger leaves an unfinished model due this afternoon.","动手补齐关键部件|Build the missing pieces","找最懂它的人一起做|Bring the right people together","重新定义展示目标|Redefine the demo goal","先确认哪些部分真的需要|Clarify what is actually needed","5,2,6,1"],["突然得到一个没有会议的下午，你怎么用？|You suddenly have a meeting-free afternoon. What do you do?","研究困扰自己的问题|Explore a lingering question","安静地喝咖啡|Quiet coffee","试做一个从未尝试的东西|Prototype something new","看看外面有什么新机会|Explore new opportunities","0,3,8,11"],["一个跨组项目在白板上画了十条箭头。你加一笔什么？|A project has ten arrows on a whiteboard. What do you add?","标出真正的决策点|Mark the real decision point","把零散箭头连成路径|Connect the scattered arrows","标上负责人之间的联系|Map relationships","圈出可能出错的地方|Circle the risks","1,4,9,10"],["大家收到同一盒散乱的积木，没有说明书。你会？|Everyone receives a box of loose bricks, with no instructions.","先搭一个能用的东西|Build something useful","让每个人贡献一块|Invite everyone to contribute","一步一步试到稳固|Test it step by step","定一个共同目标再开始|Set a shared direction","5,2,7,6"],["办公室的钟突然逆转，你可以重来一件事。|The office clock runs backward. Redo one thing.","尝试当时没选的路线|Try the path not taken","早点拒绝不必要的事|Decline unnecessary things earlier","耐心把小事做扎实|Do the small things thoroughly","更早开启下一段旅程|Start the next adventure earlier","8,3,7,11"],["下班前发现一张便签：明天会有惊喜。你怎么想？|A note says tomorrow brings a surprise. Your reaction?","猜猜背后有什么规律|Look for patterns","准备几种应对方案|Prepare multiple options","问问别人有没有收到|Ask whether others got one","先确认会不会影响计划|Check whether plans are at risk","0,4,9,10"],["最后，你可以给团队留下一个永久生效的魔法。|Finally, leave your team one permanent spell.","让工具自动变好用|Make tools improve themselves","让求助总能找到人|Make help easy to find","让每件事都有明确方向|Give everything clear direction","让大家看清隐藏的机会|Reveal hidden opportunities","5,2,6,1"]].map(([q,...rest])=>({q:pair(q),o:rest.slice(0,4).map(pair),weights:rest[4].split(',').map(Number)}))});
