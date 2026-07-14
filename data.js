window.SENTENCE_TRAINER_DATA = {
  levels: [
    { id: "A1", name: "Beginner", goal: "Câu ngắn để nói nhu cầu cơ bản" },
    { id: "A2", name: "Elementary", goal: "Mô tả thói quen, kế hoạch và lý do đơn giản" },
    { id: "B1", name: "Intermediate", goal: "Nói về trải nghiệm, vấn đề và ý kiến cá nhân" },
    { id: "B2", name: "Upper Intermediate", goal: "Nói rõ quan điểm, giả định và điều kiện" },
    { id: "C1", name: "Advanced", goal: "Diễn đạt ý phức tạp tự nhiên và mềm" },
    { id: "C2", name: "Proficient", goal: "Tinh chỉnh sắc thái, nhấn mạnh và lập luận" }
  ],
  lessons: [
    {
      id: "a1-need-water",
      level: "A1",
      topic: "Daily needs",
      pattern: "S + need/want + noun",
      vi: "Tôi cần một chút nước.",
      en: "I need some water.",
      blank: "I ___ some water.",
      blankAnswer: ["need"],
      words: ["I", "need", "some", "water."],
      starter: "I need ...",
      chunks: [
        ["I need", "Tôi cần"],
        ["some water", "một chút nước"]
      ],
      tip: "Dùng 'some' khi nói về một lượng không xác định.",
      mistake: "Không đặt 'some' sau danh từ: 'water some'."
    },
    {
      id: "a1-like-job",
      level: "A1",
      topic: "Work",
      pattern: "S + like + noun/gerund",
      vi: "Tôi thích công việc của mình.",
      en: "I like my job.",
      blank: "I ___ my job.",
      blankAnswer: ["like"],
      words: ["I", "like", "my", "job."],
      starter: "I like ...",
      chunks: [
        ["I like", "Tôi thích"],
        ["my job", "công việc của mình"]
      ],
      tip: "'My' dùng khi nói về thứ thuộc về bạn.",
      mistake: "Không nói 'I like job my'."
    },
    {
      id: "a1-can-help",
      level: "A1",
      topic: "Help",
      pattern: "Can + S + verb?",
      vi: "Bạn có thể giúp tôi không?",
      en: "Can you help me?",
      blank: "Can you ___ me?",
      blankAnswer: ["help"],
      words: ["Can", "you", "help", "me?"],
      starter: "Can you ...?",
      chunks: [
        ["Can you", "Bạn có thể"],
        ["help me", "giúp tôi"]
      ],
      tip: "Sau 'can' dùng động từ nguyên mẫu: help, not helps.",
      mistake: "Không thêm 'to' sau can trong câu này."
    },
    {
      id: "a1-going-home",
      level: "A1",
      topic: "Plans",
      pattern: "S + be going to + place",
      vi: "Tôi sẽ về nhà sau giờ làm.",
      en: "I am going home after work.",
      blank: "I am going home ___ work.",
      blankAnswer: ["after"],
      words: ["I", "am going", "home", "after work."],
      starter: "I am going ...",
      chunks: [
        ["I am going home", "Tôi về nhà"],
        ["after work", "sau giờ làm"]
      ],
      tip: "'After work' là cụm rất tự nhiên khi nói về thời điểm.",
      mistake: "Không cần 'to' trước 'home'."
    },
    {
      id: "a2-learning-work",
      level: "A2",
      topic: "Learning",
      pattern: "S + be + V-ing + for + reason",
      vi: "Tôi đang học tiếng Anh vì công việc.",
      en: "I am learning English for work.",
      blank: "I am ___ English for work.",
      blankAnswer: ["learning"],
      words: ["I", "am learning", "English", "for work."],
      starter: "I am learning ...",
      chunks: [
        ["I am learning English", "Tôi đang học tiếng Anh"],
        ["for work", "vì công việc"]
      ],
      tip: "Dùng hiện tại tiếp diễn khi hành động đang diễn ra trong giai đoạn này.",
      mistake: "Không nói 'I learning English'."
    },
    {
      id: "a2-meeting-tomorrow",
      level: "A2",
      topic: "Schedule",
      pattern: "S + have/has + event + time",
      vi: "Tôi có một cuộc họp vào sáng mai.",
      en: "I have a meeting tomorrow morning.",
      blank: "I have a meeting ___ morning.",
      blankAnswer: ["tomorrow"],
      words: ["I", "have", "a meeting", "tomorrow morning."],
      starter: "I have ...",
      chunks: [
        ["I have a meeting", "Tôi có một cuộc họp"],
        ["tomorrow morning", "sáng mai"]
      ],
      tip: "Với lịch trình, 'have a meeting' tự nhiên hơn 'get a meeting'.",
      mistake: "Không cần giới từ trước 'tomorrow morning'."
    },
    {
      id: "a2-because-tired",
      level: "A2",
      topic: "Reasons",
      pattern: "S + feel + adjective + because + clause",
      vi: "Tôi thấy hơi mệt vì tôi ngủ không ngon.",
      en: "I feel a bit tired because I did not sleep well.",
      blank: "I feel a bit tired because I did not ___ well.",
      blankAnswer: ["sleep"],
      words: ["I", "feel", "a bit tired", "because", "I did not sleep well."],
      starter: "I feel ... because ...",
      chunks: [
        ["I feel a bit tired", "Tôi thấy hơi mệt"],
        ["because I did not sleep well", "vì tôi ngủ không ngon"]
      ],
      tip: "Sau 'did not' dùng động từ nguyên mẫu: sleep.",
      mistake: "Không nói 'did not slept'."
    },
    {
      id: "a2-send-email",
      level: "A2",
      topic: "Office",
      pattern: "Could you + verb + object?",
      vi: "Bạn có thể gửi email đó cho tôi được không?",
      en: "Could you send me that email?",
      blank: "Could you ___ me that email?",
      blankAnswer: ["send"],
      words: ["Could", "you", "send me", "that email?"],
      starter: "Could you ...?",
      chunks: [
        ["Could you", "Bạn có thể"],
        ["send me that email", "gửi email đó cho tôi"]
      ],
      tip: "'Could you' lịch sự hơn 'Can you' trong công việc.",
      mistake: "Không thêm 'to' giữa send và me trong mẫu này."
    },
    {
      id: "b1-booked-ticket",
      level: "B1",
      topic: "Problem solving",
      pattern: "Past simple + but + present perfect",
      vi: "Tôi đã đặt vé nhưng vẫn chưa nhận được email xác nhận.",
      en: "I booked the ticket, but I have not received the confirmation email yet.",
      blank: "I booked the ticket, but I have not ___ the confirmation email yet.",
      blankAnswer: ["received"],
      words: ["I", "booked", "the ticket,", "but", "I have not received", "the confirmation email", "yet."],
      starter: "I booked ..., but I have not ...",
      chunks: [
        ["I booked the ticket", "Tôi đã đặt vé"],
        ["but I have not received", "nhưng tôi vẫn chưa nhận được"],
        ["the confirmation email yet", "email xác nhận"]
      ],
      tip: "'Yet' thường đặt cuối câu phủ định hiện tại hoàn thành.",
      mistake: "Dùng 'received', không dùng 'receive' sau 'have not'."
    },
    {
      id: "b1-explain-issue",
      level: "B1",
      topic: "Clarifying",
      pattern: "Could you + verb + what/how/why",
      vi: "Bạn có thể giải thích vấn đề này xảy ra như thế nào không?",
      en: "Could you explain how this issue happened?",
      blank: "Could you explain how this issue ___?",
      blankAnswer: ["happened"],
      words: ["Could", "you", "explain", "how", "this issue", "happened?"],
      starter: "Could you explain how ...?",
      chunks: [
        ["Could you explain", "Bạn có thể giải thích"],
        ["how this issue happened", "vấn đề này xảy ra như thế nào"]
      ],
      tip: "Trong câu hỏi gián tiếp, dùng thứ tự câu khẳng định: how this issue happened.",
      mistake: "Không đảo 'did this issue happen' sau explain."
    },
    {
      id: "b1-working-on",
      level: "B1",
      topic: "Status update",
      pattern: "S + be working on + noun",
      vi: "Tôi đang xử lý báo cáo và sẽ gửi nó hôm nay.",
      en: "I am working on the report and will send it today.",
      blank: "I am working ___ the report and will send it today.",
      blankAnswer: ["on"],
      words: ["I", "am working on", "the report", "and", "will send it", "today."],
      starter: "I am working on ...",
      chunks: [
        ["I am working on the report", "Tôi đang xử lý báo cáo"],
        ["and will send it today", "và sẽ gửi nó hôm nay"]
      ],
      tip: "'Work on' = đang làm/xử lý một việc.",
      mistake: "Không nói 'working the report'."
    },
    {
      id: "b1-should-practice",
      level: "B1",
      topic: "Advice",
      pattern: "S + should + verb + if + clause",
      vi: "Bạn nên luyện nói mỗi ngày nếu muốn tự tin hơn.",
      en: "You should practice speaking every day if you want to feel more confident.",
      blank: "You should practice speaking every day if you want to ___ more confident.",
      blankAnswer: ["feel"],
      words: ["You", "should practice speaking", "every day", "if", "you want to feel", "more confident."],
      starter: "You should ... if ...",
      chunks: [
        ["You should practice speaking", "Bạn nên luyện nói"],
        ["every day", "mỗi ngày"],
        ["if you want to feel more confident", "nếu muốn tự tin hơn"]
      ],
      tip: "Sau 'should' dùng động từ nguyên mẫu.",
      mistake: "Không dùng 'should to practice'."
    },
    {
      id: "b2-more-confident",
      level: "B2",
      topic: "Confidence",
      pattern: "If + past simple, would + verb",
      vi: "Nếu tôi tự tin hơn, tôi sẽ phát biểu nhiều hơn trong các cuộc họp tiếng Anh.",
      en: "If I were more confident, I would speak up more in English meetings.",
      blank: "If I ___ more confident, I would speak up more in English meetings.",
      blankAnswer: ["were"],
      words: ["If", "I were more confident,", "I would speak up", "more", "in English meetings."],
      starter: "If I were ..., I would ...",
      chunks: [
        ["If I were more confident", "Nếu tôi tự tin hơn"],
        ["I would speak up more", "tôi sẽ phát biểu nhiều hơn"],
        ["in English meetings", "trong các cuộc họp tiếng Anh"]
      ],
      tip: "Second conditional dùng để nói về tình huống giả định ở hiện tại.",
      mistake: "Với mẫu giả định, 'If I were' tự nhiên và chuẩn hơn 'If I am'."
    },
    {
      id: "b2-although-vocab",
      level: "B2",
      topic: "Learning barrier",
      pattern: "Although + clause, S + still + verb",
      vi: "Mặc dù tôi biết khá nhiều từ vựng, tôi vẫn khó biến ý thành câu.",
      en: "Although I know quite a lot of vocabulary, I still find it hard to turn ideas into sentences.",
      blank: "Although I know quite a lot of vocabulary, I still ___ it hard to turn ideas into sentences.",
      blankAnswer: ["find"],
      words: ["Although", "I know quite a lot of vocabulary,", "I still find it hard", "to turn ideas", "into sentences."],
      starter: "Although I ..., I still ...",
      chunks: [
        ["Although I know quite a lot of vocabulary", "Mặc dù tôi biết khá nhiều từ vựng"],
        ["I still find it hard", "tôi vẫn thấy khó"],
        ["to turn ideas into sentences", "biến ý thành câu"]
      ],
      tip: "'Find it hard to...' là mẫu rất tự nhiên để nói 'thấy khó để...'.",
      mistake: "Không nói 'I hard to turn ideas'."
    },
    {
      id: "b2-rather-than",
      level: "B2",
      topic: "Preference",
      pattern: "I would rather + verb + than + verb",
      vi: "Tôi thích luyện các câu thật hơn là học từng từ riêng lẻ.",
      en: "I would rather practice real sentences than memorize single words.",
      blank: "I would rather practice real sentences than ___ single words.",
      blankAnswer: ["memorize"],
      words: ["I", "would rather practice", "real sentences", "than", "memorize single words."],
      starter: "I would rather ... than ...",
      chunks: [
        ["I would rather practice real sentences", "Tôi thích luyện câu thật hơn"],
        ["than memorize single words", "hơn là học thuộc từng từ riêng lẻ"]
      ],
      tip: "Sau 'would rather' và 'than' dùng động từ nguyên mẫu.",
      mistake: "Không nói 'rather to practice'."
    },
    {
      id: "b2-not-only",
      level: "B2",
      topic: "Balanced point",
      pattern: "Not only + auxiliary + S + verb, but S also + verb",
      vi: "Nó không chỉ giúp tôi nhớ từ mà còn giúp tôi nói tự nhiên hơn.",
      en: "Not only does it help me remember words, but it also helps me speak more naturally.",
      blank: "Not only ___ it help me remember words, but it also helps me speak more naturally.",
      blankAnswer: ["does"],
      words: ["Not only", "does it help me", "remember words,", "but it also helps me", "speak more naturally."],
      starter: "Not only does it ..., but it also ...",
      chunks: [
        ["Not only does it help me remember words", "Nó không chỉ giúp tôi nhớ từ"],
        ["but it also helps me speak more naturally", "mà còn giúp tôi nói tự nhiên hơn"]
      ],
      tip: "Sau 'Not only' đầu câu, cần đảo trợ động từ: does it help.",
      mistake: "Không dùng 'Not only it helps' nếu đặt ở đầu câu."
    },
    {
      id: "c1-struggle-natural",
      level: "C1",
      topic: "Nuance",
      pattern: "Although + clause, S + struggle to + verb",
      vi: "Mặc dù tôi có vốn từ khá tốt, tôi vẫn gặp khó khi diễn đạt ý một cách tự nhiên.",
      en: "Although I have a decent vocabulary, I still struggle to express my ideas naturally.",
      blank: "Although I have a decent vocabulary, I still ___ to express my ideas naturally.",
      blankAnswer: ["struggle"],
      words: ["Although", "I have a decent vocabulary,", "I still struggle", "to express my ideas", "naturally."],
      starter: "Although I have ..., I still struggle to ...",
      chunks: [
        ["Although I have a decent vocabulary", "Mặc dù tôi có vốn từ khá tốt"],
        ["I still struggle", "tôi vẫn gặp khó"],
        ["to express my ideas naturally", "diễn đạt ý một cách tự nhiên"]
      ],
      tip: "'Struggle to' mang sắc thái gặp khó liên tục, rất đúng cho việc luyện nói.",
      mistake: "Không dùng 'struggle for express'."
    },
    {
      id: "c1-what-matters",
      level: "C1",
      topic: "Emphasis",
      pattern: "What matters is not X, but Y",
      vi: "Điều quan trọng không phải là biết nhiều từ, mà là dùng chúng đúng lúc.",
      en: "What matters is not knowing many words, but using them at the right time.",
      blank: "What matters is not knowing many words, but ___ them at the right time.",
      blankAnswer: ["using"],
      words: ["What matters", "is not knowing many words,", "but using them", "at the right time."],
      starter: "What matters is not ..., but ...",
      chunks: [
        ["What matters", "Điều quan trọng"],
        ["is not knowing many words", "không phải là biết nhiều từ"],
        ["but using them at the right time", "mà là dùng chúng đúng lúc"]
      ],
      tip: "Dùng câu chẻ 'What matters is...' để nhấn mạnh trong nói và viết.",
      mistake: "Sau 'not' và 'but' giữ dạng song song: knowing/using."
    },
    {
      id: "c1-by-the-time",
      level: "C1",
      topic: "Time relation",
      pattern: "By the time + clause, S + will have + V3",
      vi: "Đến khi buổi họp bắt đầu, tôi sẽ đã chuẩn bị xong các ý chính.",
      en: "By the time the meeting starts, I will have prepared my main points.",
      blank: "By the time the meeting starts, I will have ___ my main points.",
      blankAnswer: ["prepared"],
      words: ["By the time", "the meeting starts,", "I will have prepared", "my main points."],
      starter: "By the time ..., I will have ...",
      chunks: [
        ["By the time the meeting starts", "Đến khi buổi họp bắt đầu"],
        ["I will have prepared", "tôi sẽ đã chuẩn bị xong"],
        ["my main points", "các ý chính"]
      ],
      tip: "Future perfect dùng khi một việc sẽ hoàn tất trước mốc tương lai.",
      mistake: "Sau 'will have' cần V3: prepared."
    },
    {
      id: "c1-not-that",
      level: "C1",
      topic: "Soft correction",
      pattern: "It is not that + clause; it is that + clause",
      vi: "Không phải là tôi không muốn nói; mà là tôi cần thêm thời gian để sắp xếp ý.",
      en: "It is not that I do not want to speak; it is that I need more time to organize my thoughts.",
      blank: "It is not that I do not want to speak; it is that I need more time to ___ my thoughts.",
      blankAnswer: ["organize"],
      words: ["It is not that", "I do not want to speak;", "it is that", "I need more time", "to organize my thoughts."],
      starter: "It is not that ..., it is that ...",
      chunks: [
        ["It is not that I do not want to speak", "Không phải là tôi không muốn nói"],
        ["it is that I need more time", "mà là tôi cần thêm thời gian"],
        ["to organize my thoughts", "để sắp xếp ý"]
      ],
      tip: "Mẫu này giúp sửa lại cách người khác hiểu về bạn một cách mềm.",
      mistake: "Không cần lặp 'because' sau 'it is that'."
    },
    {
      id: "c2-not-so-much",
      level: "C2",
      topic: "Precision",
      pattern: "It is not so much X as Y",
      vi: "Vấn đề không hẳn là thiếu từ, mà là thiếu phản xạ câu.",
      en: "It is not so much a lack of vocabulary as a lack of sentence reflexes.",
      blank: "It is not so much a lack of vocabulary as a lack of sentence ___.",
      blankAnswer: ["reflexes"],
      words: ["It is not so much", "a lack of vocabulary", "as a lack of", "sentence reflexes."],
      starter: "It is not so much ... as ...",
      chunks: [
        ["It is not so much a lack of vocabulary", "Vấn đề không hẳn là thiếu từ"],
        ["as a lack of sentence reflexes", "mà là thiếu phản xạ câu"]
      ],
      tip: "Mẫu 'not so much X as Y' giúp nói rất gọn và có sắc thái phân tích.",
      mistake: "Dùng cấu trúc song song sau 'so much' và 'as'."
    },
    {
      id: "c2-all-the-more",
      level: "C2",
      topic: "Emphasis",
      pattern: "All the more reason to + verb",
      vi: "Chính vì vậy tôi càng có lý do để luyện các mẫu câu mỗi ngày.",
      en: "That is all the more reason to practice sentence patterns every day.",
      blank: "That is all the more reason to ___ sentence patterns every day.",
      blankAnswer: ["practice"],
      words: ["That is", "all the more reason", "to practice", "sentence patterns", "every day."],
      starter: "That is all the more reason to ...",
      chunks: [
        ["That is all the more reason", "Chính vì vậy càng có lý do"],
        ["to practice sentence patterns", "để luyện các mẫu câu"],
        ["every day", "mỗi ngày"]
      ],
      tip: "Dùng khi một lý do vừa nêu ra làm hành động trở nên cần thiết hơn.",
      mistake: "Sau 'reason to' dùng động từ nguyên mẫu."
    },
    {
      id: "c2-hardly-had",
      level: "C2",
      topic: "Inversion",
      pattern: "Hardly had + S + V3 when + clause",
      vi: "Tôi vừa mới bắt đầu nói thì đã quên câu tiếp theo.",
      en: "Hardly had I started speaking when I forgot the next sentence.",
      blank: "Hardly had I ___ speaking when I forgot the next sentence.",
      blankAnswer: ["started"],
      words: ["Hardly had", "I started speaking", "when", "I forgot", "the next sentence."],
      starter: "Hardly had I ..., when ...",
      chunks: [
        ["Hardly had I started speaking", "Tôi vừa mới bắt đầu nói"],
        ["when I forgot the next sentence", "thì đã quên câu tiếp theo"]
      ],
      tip: "Đảo ngữ này trang trọng hơn, phù hợp viết hoặc nói nâng cao.",
      mistake: "Sau 'Hardly had' dùng V3/past participle: started."
    },
    {
      id: "c2-the-more",
      level: "C2",
      topic: "Correlation",
      pattern: "The more + clause, the more + clause",
      vi: "Càng luyện đặt câu trong ngữ cảnh, tôi càng nói ít bị đứng hơn.",
      en: "The more I practice sentences in context, the less I freeze when speaking.",
      blank: "The more I practice sentences in context, the less I ___ when speaking.",
      blankAnswer: ["freeze"],
      words: ["The more", "I practice sentences", "in context,", "the less I freeze", "when speaking."],
      starter: "The more ..., the less ...",
      chunks: [
        ["The more I practice sentences in context", "Càng luyện câu trong ngữ cảnh"],
        ["the less I freeze", "tôi càng ít bị đứng"],
        ["when speaking", "khi nói"]
      ],
      tip: "Cặp 'the more/the less' giúp nói về mối quan hệ tăng-giảm.",
      mistake: "Không bỏ 'the' trước more/less trong mẫu này."
    }
  ]
};
