// Change navbar style on scroll
$(window).on('scroll', function () {
    if ($(this).scrollTop() > 2) {
        $('.navbar').addClass('scrolled');
    } else {
        $('.navbar').removeClass('scrolled');
    }
});

// Smooth scroll for internal links
$('a.nav-link, .btn-start, #bookNow').on('click', function (e) {
    const target = $(this).attr('href');
    if (target && target.startsWith('#') && $(target).length) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: $(target).offset().top - 72 }, 500);
    }
});

// Subtle press animation
$('.btn-cta').on('mousedown', function () { $(this).css('transform', 'scale(0.98)'); })
    .on('mouseup mouseleave', function () { $(this).css('transform', ''); });




var swiper = new Swiper(".mySwiper", {
    slidesPerView: 2,
    spaceBetween: 24,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".next-button",
        prevEl: ".prev-button",
    },
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        }
    }
});




// // jQuery hover effect (optional)
$(".testimonial-card").hover(function () {
    $(this).css("transform", "translateY(-6px)");
}, function () {
    $(this).css("transform", "none");
});





$(document).ready(function () {
    $(".btn-subscribe").click(function () {
        let email = $(".newsletter input").val();
        if (email === "") {
            alert("Please enter your email!");
        } else {
            alert("Thank you for subscribing, " + email);
            $(".newsletter input").val("");
        }
    });
});









$(document).ready(function () {

    // 🔍 Live Search
    $("#search").on("keyup", function () {
        let value = $(this).val().toLowerCase();
        $(".product-item").filter(function () {
            $(this).toggle($(this).data("name").toLowerCase().indexOf(value) > -1)
        });
    });

    // 🔄 Sorting
    $("#sort").on("change", function () {
        let order = $(this).val();
        let items = $(".product-item").get();

        items.sort(function (a, b) {
            let priceA = $(a).data("price");
            let priceB = $(b).data("price");
            if (order === "low") return priceA - priceB;
            if (order === "high") return priceB - priceA;
        });

        $.each(items, function (i, item) {
            $("#product-list").append(item);
        });
    });

    // 🛒 Add to Cart Counter
    let cartCount = 0;
    $(".add-cart").on("click", function () {
        cartCount++;
        $("#cart-count").text(cartCount);
        $(this).text("Added ✅").prop("disabled", true);
    });

});