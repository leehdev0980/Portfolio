
function Contact() {

    return(
        <div className="contact">
            <h2>Contact Me</h2>
            <p>If you'd like to get in touch,</p>
            <div className="form-group">
            <form action="">
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <textarea placeholder="Your Message"></textarea>
                <button type="submit">Send</button>
            </form>
            </div>
        </div>
    );
};

export default Contact;