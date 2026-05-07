"use client";

import { useEffect, useState } from "react";

const spacePhotos = [
  {
    src: "/assets/shop-reception.png",
    alt: "高端宠物洗护店前台接待区"
  },
  {
    src: "/assets/shop-wash-area.png",
    alt: "高端宠物洗护店洗护区"
  },
  {
    src: "/assets/shop-grooming-room.png",
    alt: "高端宠物洗护店美容护理区"
  }
];

const reviewSlides = [
  [
    {
      rating: "★★★★★",
      text: "我家比熊容易打结，美容师会先说明哪里不能硬梳，修完很自然，回家后也没有一直挠。",
      author: "豆豆主人",
      tag: "精修美容"
    },
    {
      rating: "★★★★★",
      text: "猫第一次在外面洗澡，本来很担心，店员一直发状态图，接回时窝在包里很放松。",
      author: "年糕主人",
      tag: "猫咪低压洗护"
    },
    {
      rating: "★★★★★",
      text: "店里没有刺鼻香味，洗完摸起来很蓬松，耳朵和脚底也清理得细，细节确实舒服。",
      author: "阿柚主人",
      tag: "基础洗护"
    }
  ],
  [
    {
      rating: "★★★★★",
      text: "老年犬腿脚不太好，工作人员会放慢节奏，中途还提醒我们皮肤有点干，挺贴心。",
      author: "米粒主人",
      tag: "老年宠护理"
    },
    {
      rating: "★★★★★",
      text: "之前在别处剪得不太满意，这次会先沟通脸型和长度，剪完精神很多，也不夸张。",
      author: "可乐主人",
      tag: "造型修剪"
    },
    {
      rating: "★★★★★",
      text: "预约时间比较准，不用和很多宠物一起等。洗护记录也会发过来，下次能直接接着做。",
      author: "小满主人",
      tag: "预约体验"
    }
  ],
  [
    {
      rating: "★★★★★",
      text: "我家猫怕吹风，店员分段吹干，还会停下来安抚。接回去没有炸毛，晚上正常吃饭。",
      author: "芝麻主人",
      tag: "敏感宠物"
    },
    {
      rating: "★★★★★",
      text: "接送很方便，到了会拍门店照片确认，洗完的毛发状态比自己在家洗稳定多了。",
      author: "奥利奥主人",
      tag: "同城接送"
    },
    {
      rating: "★★★★★",
      text: "脚底毛、指甲和耳朵都处理得很干净，香味淡淡的，不是那种盖住味道的浓香。",
      author: "团团主人",
      tag: "细节护理"
    }
  ]
];

function SpaceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showSlide = (index: number) => {
    setActiveIndex((index + spacePhotos.length) % spacePhotos.length);
  };

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % spacePhotos.length);
    }, 4200);

    return () => window.clearInterval(timerId);
  }, []);

  return (
    <div className="space-photo space-carousel" aria-label="宠物洗护店环境照片轮播">
      <div className="carousel-track">
        {spacePhotos.map((photo, index) => (
          <img
            className={`carousel-slide${index === activeIndex ? " is-active" : ""}`}
            src={photo.src}
            alt={photo.alt}
            key={photo.src}
          />
        ))}
      </div>
      <button
        className="carousel-btn carousel-prev"
        type="button"
        aria-label="上一张门店照片"
        onClick={() => showSlide(activeIndex - 1)}
      >
        &#8249;
      </button>
      <button
        className="carousel-btn carousel-next"
        type="button"
        aria-label="下一张门店照片"
        onClick={() => showSlide(activeIndex + 1)}
      >
        &#8250;
      </button>
      <div className="carousel-dots" aria-label="选择门店照片">
        {spacePhotos.map((photo, index) => (
          <button
            className={`carousel-dot${index === activeIndex ? " is-active" : ""}`}
            type="button"
            aria-label={`第 ${index + 1} 张门店照片`}
            onClick={() => showSlide(index)}
            key={photo.src}
          />
        ))}
      </div>
    </div>
  );
}

function ReviewCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showSlide = (index: number) => {
    setActiveIndex((index + reviewSlides.length) % reviewSlides.length);
  };

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % reviewSlides.length);
    }, 5200);

    return () => window.clearInterval(timerId);
  }, []);

  return (
    <div className="review-carousel" aria-label="客户评价轮播">
      <div className="review-window">
        <div
          className="review-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {reviewSlides.map((slide, slideIndex) => (
            <div className="review-slide" key={`review-slide-${slideIndex}`}>
              {slide.map((review) => (
                <article className="review" key={review.author}>
                  <div className="review-topline">
                    <div className="stars" aria-label="五星评价">{review.rating}</div>
                    <span>{review.tag}</span>
                  </div>
                  <p>{review.text}</p>
                  <strong>{review.author}</strong>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="review-controls">
        <button
          className="review-arrow"
          type="button"
          aria-label="上一组客户评价"
          onClick={() => showSlide(activeIndex - 1)}
        >
          &#8249;
        </button>
        <div className="review-dots" aria-label="选择客户评价">
          {reviewSlides.map((_, index) => (
            <button
              className={`review-dot${index === activeIndex ? " is-active" : ""}`}
              type="button"
              aria-label={`第 ${index + 1} 组客户评价`}
              onClick={() => showSlide(index)}
              key={`review-dot-${index}`}
            />
          ))}
        </div>
        <button
          className="review-arrow"
          type="button"
          aria-label="下一组客户评价"
          onClick={() => showSlide(activeIndex + 1)}
        >
          &#8250;
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#">
            <span className="brand-mark" aria-hidden="true">爪</span>
            <span>暖爪宠物洗护</span>
          </a>
          <div className="nav-links">
            <a href="#services">服务</a>
            <a href="#process">流程</a>
            <a href="#space">门店</a>
            <a href="#contact">联系</a>
          </div>
          <a className="nav-cta" href="#booking">立即预约</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div>
            <p className="eyebrow">透明洗护间 · 一宠一档 · 可视化护理</p>
            <h1>暖爪宠物洗护</h1>
            <p className="hero-copy">
              给猫狗做一次轻松、干净、有耐心的洗护。洗澡、美容、除结、基础体检提示和接送服务，一站完成。
            </p>
            <div className="hero-actions">
              <a className="primary-btn" href="#booking">预约洗护</a>
              <a className="secondary-btn" href="#services">查看价目</a>
            </div>
            <div className="quick-facts" aria-label="门店亮点">
              <div className="fact">
                <strong>45-90 分钟</strong>
                <span>常规洗护完成时长</span>
              </div>
              <div className="fact">
                <strong>1 对 1</strong>
                <span>独立美容师照看</span>
              </div>
              <div className="fact">
                <strong>8 年</strong>
                <span>洗护美容经验</span>
              </div>
            </div>
          </div>

          <form className="booking-panel" id="booking">
            <h2>快速预约</h2>
            <p>留下信息后，店员会在营业时间内确认档期。</p>
            <div className="form-grid">
              <label>
                宠物类型
                <select defaultValue="小型犬洗护">
                  <option>小型犬洗护</option>
                  <option>中大型犬洗护</option>
                  <option>猫咪洗护</option>
                  <option>美容造型</option>
                </select>
              </label>
              <label>
                到店日期
                <input type="date" />
              </label>
              <label>
                期望到店时间
                <input type="time" />
              </label>
              <label>
                手机号码
                <input type="tel" placeholder="例如 138 0000 0000" />
              </label>
              <button className="primary-btn" type="button">提交预约</button>
            </div>
          </form>
        </div>
      </section>

      <main>
        <section className="services" id="services">
          <div className="section-inner">
            <div className="section-heading">
              <h2>常用洗护服务</h2>
              <p>按毛量、体型和皮肤状态确认最终价格。所有项目默认包含耳道清洁、指甲修剪和脚底毛护理。</p>
            </div>
            <div className="service-grid">
              <article className="service-card">
                <div className="service-image">
                  <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80" alt="两只干净的狗坐在户外" />
                </div>
                <div className="service-body">
                  <h3>基础香波洗护</h3>
                  <p>温和清洁、吹干梳顺、基础护理，适合日常清洁和换季维护。</p>
                  <div className="price"><span>¥88 起</span><small>约 45 分钟</small></div>
                </div>
              </article>
              <article className="service-card">
                <div className="service-image">
                  <img src="/assets/shop-grooming-room.png" alt="宠物美容护理区" />
                </div>
                <div className="service-body">
                  <h3>精修美容造型</h3>
                  <p>依据脸型、毛质和生活习惯修剪，让造型好看也好打理。</p>
                  <div className="price"><span>¥168 起</span><small>约 90 分钟</small></div>
                </div>
              </article>
              <article className="service-card">
                <div className="service-image">
                  <img src="https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=80" alt="猫咪安静地看向镜头" />
                </div>
                <div className="service-body">
                  <h3>猫咪低压洗护</h3>
                  <p>分段安抚、低噪吹干、观察应激状态，胆小猫也能慢慢适应。</p>
                  <div className="price"><span>¥138 起</span><small>预约制</small></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="process" id="process">
          <div className="section-inner">
            <div className="section-heading">
              <h2>从到店到接回</h2>
              <p>每一步都尽量让主人放心，也让宠物少一点紧张。</p>
            </div>
            <div className="steps">
              <div className="step">
                <h3>毛发与皮肤检查</h3>
                <p>先看打结、皮屑、耳朵和脚垫状态，再确认适合的洗护方案。</p>
              </div>
              <div className="step">
                <h3>专用香波清洁</h3>
                <p>按皮肤敏感度选择香波，冲洗到无残留，降低瘙痒风险。</p>
              </div>
              <div className="step">
                <h3>低噪吹干梳顺</h3>
                <p>分层吹干，不强拉毛结，让长毛宠物也能舒服一点。</p>
              </div>
              <div className="step">
                <h3>护理反馈</h3>
                <p>接回时同步护理建议、异常观察点和下次洗护周期。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space" id="space">
          <div className="section-inner space-layout">
            <SpaceCarousel />
            <div>
              <div className="section-heading">
                <h2>看得见的干净</h2>
              </div>
              <div className="feature-list">
                <div className="feature">
                  <div className="feature-icon">净</div>
                  <div>
                    <h3>用品分区消毒</h3>
                    <p>毛巾、梳具、浴盆分区清洗消毒，减少交叉接触。</p>
                  </div>
                </div>
                <div className="feature">
                  <div className="feature-icon">静</div>
                  <div>
                    <h3>低噪等待区</h3>
                    <p>错峰预约，减少陌生宠物同时等待造成的压力。</p>
                  </div>
                </div>
                <div className="feature">
                  <div className="feature-icon">护</div>
                  <div>
                    <h3>敏感宠物备注</h3>
                    <p>可记录怕水、怕吹风、皮肤敏感、老年宠等护理偏好。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="reviews">
          <div className="section-inner">
            <div className="section-heading">
              <h2>主人们的反馈</h2>
              <p>我们更在意宠物回家后的状态：毛发是否清爽，情绪是否稳定。</p>
            </div>
            <ReviewCarousel />
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="section-inner">
            <div>
              <h2>今天也可以干干净净回家</h2>
              <p>
                门店在北京邮电大学附近，靠近西土城路与学院南路一带。建议提前 1 天预约，幼宠、老年宠、术后宠请先说明身体情况。
              </p>
              <div className="location-map" aria-label="暖爪宠物洗护门店位置示意图">
                <img src="/assets/shop-location-map.png" alt="北京市海淀区西土城路 10 号附近的宠物店风格地图" />
                <div className="map-pin" aria-hidden="true"><span>爪</span></div>
                <div className="map-label">
                  <strong>暖爪宠物洗护</strong>
                  <span>北京市海淀区西土城路 10 号</span>
                </div>
              </div>
            </div>
            <div className="contact-box">
              <div className="contact-row">
                <span>营业时间</span>
                <strong>10:00 - 20:30</strong>
              </div>
              <div className="contact-row">
                <span>预约电话</span>
                <strong>010-8888-6620</strong>
              </div>
              <div className="contact-row">
                <span>门店地址</span>
                <strong>北京市海淀区西土城路 10 号</strong>
              </div>
              <div className="contact-row">
                <span>接送范围</span>
                <strong>北邮周边 3 公里内</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>© 2026 暖爪宠物洗护</span>
          <span>一宠一护理档案 · 预约优先 · 到店可视</span>
        </div>
      </footer>
    </>
  );
}
