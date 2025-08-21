import { Form } from 'react-router-dom';

const SubmitForm = () => {
    return (
        <Form method="post">
            <input type="text" name="username" placeholder="Enter your username" />
            <button type="submit">Submit</button>
        </Form>
    );
}

export default SubmitForm
