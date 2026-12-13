function page1Animation() {
    var tl = gsap.timeline()

    tl.from("nav h1 , nav h4 , nav button", {
        y: -40,
        opacity: 0,
        delay: 0.5,
        duration: 0.7,
        stagger: 0.15,
    })
    tl.from(".center-part1 h1", {
        x: -200,
        opacity: 0,
        duration: 0.5,
    })
    tl.from(".center-part1 p", {
        x: -100,
        opacity: 0,
        duration: 0.4,
    })
    tl.from(".center-part1 button", {
        opacity: 0,
        duration: 0.4,
    })
    tl.from(".center-part2 img", {
        opacity: 0,
        duration: 0.5,
        x: 200,
    }, "-=0.7")
    tl.from(".section1bottom img", {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.6,
    })
}
page1Animation();

function page2Animation() {
    var tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".section2",
            scroller: "body",
            // markers: true,
            start: "top 50%",
            end: "top -50%",
            scrub: 2,
        }
    })
    tl2.from(".services", {
        y: 40,
        opacity: 0,
        duration: 0.5,
    })
    tl2.from(".line1.elem.left", {
        x: -300,
        opacity: 0,
        duration: 1,
    }, "side1")
    tl2.from(".line1.elem.right", {
        x: 300,
        opacity: 0,
        duration: 1,
    }, "side1")

    tl2.from(".line2.elem.left", {
        x: -300,
        opacity: 0,
        duration: 1,
    }, "side2")

    tl2.from(".line2.elem.right", {
        x: 300,
        opacity: 0,
        duration: 1,
    }, "side2")

    tl2.from(".line2.elem.left3", {
        x: -300,
        opacity: 0,
        duration: 1,
    })

    tl2.from(".line2.elem.right3", {
        x: 300,
        opacity: 0,
        duration: 1,
    })

}
page2Animation();

function page3Animation(){
    var tl3 = gsap.timeline({
    scrollTrigger:{
        trigger: "#section3",
        // markers: true,
        end: "top -40%",
        start: "top 50%",
        scrub: 2,
        scroller: "body",
    }
})

tl3.from("#section3 .box .element .elem-part1 h2", {
    x: -40,
    scale:0,
    opacity: 0,
    duration: 1.2,
    ease:"back.out(1.5)",
},"sec2")
tl3.from("#section3 .box .element .elem-part1 p",{
    x:-100,
    opacity: 0,
    duration: 0.5,
},"sec2")
tl3.from(".elempart2 img",{
    x:100,
    opacity: 0,
    duration: 0.5,
},"sec2")
tl3.from(".services2", {
    opacity: 0,
    duration: 0.5,
    y: 40,
    })
tl3.from(".elem3", {
    opacity: 0,
    duration: 0.5,
    y: 40,
    })
}
page3Animation();

function page4Animation(){
    var tl4 = gsap.timeline({
    scrollTrigger: {
            trigger: "#section4",
            scroller: "body",
            // markers: true,
            start: "top 50%",
            end: "top -50%",
            scrub: 2,
        }
})

tl4.from(".part1", {
    opacity: 0,
    duration: 1,
    y: 40,
    
    // ease:"back.out(1.5)",
})

tl4.from("#box1-sec4", {
    // opacity: 0,
    // duration: 0.5,
    // y: 150,
    y: 40,
    scale:0,
    opacity: 0,
    duration: 1.2,
    ease:"back.out(1.5)",
})
tl4.from("#box2-sec4", {
    // opacity: 0,
    // x: -240,
    // duration: 0.5,
    y: 40,
    scale:0,
    opacity: 0,
    duration: 1.2,
    ease:"back.out(1.5)",
})
tl4.from("#box3-sec4", {
    // opacity: 0,
    // x: 220,
    // duration: 0.5,
    y: 40,
    scale:0,
    opacity: 0,
    duration: 1.2,
    ease:"back.out(1.5)",
})
tl4.from("#box4-sec4", {
    // opacity: 0,
    // x: -220,
    // duration: 0.5,
    y: 40,
    scale:0,
    opacity: 0,
    duration: 1.2,
    ease:"back.out(1.5)",
})
tl4.from("#box5-sec4", {
    // opacity: 0,
    // y: 220,
    // duration: 0.6,
    y: 40,
    scale:0,
    opacity: 0,
    duration: 1.2,
    ease:"back.out(1.5)",
})
}
page4Animation();

function page5Animation(){
    var tl5 = gsap.timeline({
    scrollTrigger: {
            trigger: "#section5",
            scroller: "body",
            // markers: true,
            start: "top 50%",
            end: "top -50%",
            scrub: 2,
        }
})

tl5.from("#section5 .part2", {
    y: 40,
    scale:0,
    opacity: 0,
    duration: 1.2,
    ease:"back.out(10)",
    borderRadius:"1050%",
});

tl5.from("#section5 .part3 button", {
    y: 40,
    scale:0,
    opacity: 0,
    duration: 1.2,
    ease:"back.out(1)",
});
}
page5Animation();

function page6Animation(){
    var tl6 = gsap.timeline({
    scrollTrigger: {
            trigger: ".pos-contact-section",
            scroller: "body",
            // markers: true,
            start: "top 50%",
            end: "top -50%",
            scrub: 2,
        }
})

tl6.from(".pos-contact-header", {
    opacity: 0,
    duration: 0.5,
    y: 40,
    // scale:0,
    ease:"back.out(1.5)",
},"sec6")

tl6.from(".pos-contact-img-wrap", {
    opacity: 0,
    duration: 0.5,
    x: 40,
    // scale:0,
    ease:"back.out(1.5)",
},"sec6")
}
page6Animation();

function page7Animation(){
    var tl7 = gsap.timeline({
    scrollTrigger: {
            trigger: ".pos-footer-section",
            scroller: "body",
            // markers: true,
            start: "top 110%",
            end: "top -5%",
            scrub: 2,
        }
})

tl7.from(".pos-footer-contact", {
    opacity: 0,
    duration: 0.5,
    x: -100,
    // scale:0,
},"sec7")

tl7.from(".pos-footer-socials", {
    opacity: 0,
    duration: 0.5,
    y: 80,
    // scale:0,
},"sec7")

tl7.from(".pos-footer-newsletter", {
    opacity: 0,
    duration: 0.5,
    x: 80,
    scale:0,
    ease:"back.out(1.5)",
},"sec7")
}
page7Animation();