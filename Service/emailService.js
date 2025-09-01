import nodemailer from "nodemailer";

const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendOrderConfirmation = async (order: any, user: any) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: `Order Confirmation - #${order._id}`,
    html: `
      <h2>Thank you for your order!</h2>
      <p>Your order has been confirmed and is being processed.</p>
      
      <h3>Order Details:</h3>
      <p><strong>Order ID:</strong> ${order._id}</p>
      <p><strong>Order Date:</strong> ${order.createdAt.toLocaleDateString()}</p>
      <p><strong>Total Amount:</strong> ₦${order.totalAmount.toLocaleString()}</p>
      
      <h3>Items:</h3>
      ${order.items
        .map(
          (item: any) => `
        <div>
          <p><strong>${item.name}</strong> - ${
            item.quantity
          } x ₦${item.price.toLocaleString()}</p>
        </div>
      `
        )
        .join("")}
      
      <h3>Shipping Address:</h3>
      <p>${order.shippingAddress.firstName} ${
      order.shippingAddress.lastName
    }</p>
      <p>${order.shippingAddress.street}</p>
      <p>${order.shippingAddress.city}, ${order.shippingAddress.state} ${
      order.shippingAddress.zipCode
    }</p>
      <p>${order.shippingAddress.country}</p>
      
      <p>Thank you for shopping with VoltWise!</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};
